## Problem

**Bring the logs of all servers in line with the leader's log, and know which balls can no longer be lost.**

```text
Input       Output
15          ball at 3
3 2         to 1: prev 2 term 1, entries 1, commit 0
3 1:4 1:1   1: no 0 term 3, length 2, commit 0
2 1:4 2:W   from 1: leader commit 0
1 1:4 1:1   to 1: prev 1 term 1, entries 2, commit 0
ball 6      1: yes 3 term 3, length 3, commit 0
send 1      from 1: leader commit 3
give 0      to 1: prev 3 term 3, entries 0, commit 3
give 0      1: yes 3 term 3, length 3, commit 3
send 1      from 1: leader commit 3
give 0      to 2: prev 2 term 1, entries 1, commit 3
give 0      log 0 commit 3 1:4 1:1 3:6
send 1      log 1 commit 3 1:4 1:1 3:6
give 0      log 2 commit 0 1:4 1:1
give 0
send 2
```

Server 1 refuses because place 2 differs. One step back, place 1 agrees, its old ball goes and the leader's balls come. Then 2 of 3 servers have a ball of term 3, and it is committed.

## Understand The Problem

- A term and a place name an entry. If they agree in 2 logs, all entries before agree too.
- `next` is a guess of where to go on. `match` is known for sure and never goes down.
- A committed ball may be shown on the scoreboard: more than half of the servers hold it.

> **Note:** A follower learns of the commit only with the next message.

## Coming Up With The Solution

### Example 1: a short message that comes late

The leader sends entry 1, and that message is slow. It sends again, now entries 1 and 2, and the follower takes both. Then the slow message comes: entry 1 after place 0. Place 1 already has this term, so nothing is cut, and place 2 stays.

**Why this example?** The leader has counted this follower for place 2. If it cut its log, a committed ball could be on too few servers.

### Brute force

Keep all replies and work out both numbers again each time. That is right, but every reply costs a walk over all earlier ones.

### Optimal

The follower checks 1 entry, then goes through the new ones and cuts only at a different term. The leader steps back after a no and jumps after a yes, and looks for the commit from the end of its log, only among entries of its own term.

## Writing The Solution

Make one `Leader`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(most) per message, O(n · new entries) per reply and the extra space is O(length of the log) per server.

Common mistake: Committing an old entry because a majority has it. A server with a newer term in its last entry could still become leader and replace it. An entry of the leader's own term on a majority stops that.

**Count copies only for your own term; the entry you commit takes all before it along.**
