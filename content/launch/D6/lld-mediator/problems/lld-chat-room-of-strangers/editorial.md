## Problem

**Let members talk to each other although each knows only the room.**

```text
Input               Output
7                   yes
user asha a         yes
user ravi a         yes
user meera a        2
say asha hi         yes
tell ravi asha ok   no
tell ravi zoya ok   ravi:ok
inbox asha
```

asha says `hi`, and the room calls `receive` on ravi and meera. The whisper finds asha in the room and does not find zoya.

## Understand The Problem

- `Room` and `Member` know each other as interfaces only. So your user works in the program's room, and the program's bot works in yours.
- Who is present is a fact of the room. What was heard is a fact of the user.
- `receive` runs code that you have not written, and it may call the room again.

> **Note:** This is the mediator pattern: many objects talk through one, and none of them holds the others.

## Coming Up With The Solution

### Example 1: a hostel's evening chat

dev, a bot and tara are in the room. dev says `bye`. The room notes that the bot and tara are to hear it. The bot hears it and leaves. tara is on the note, so she hears it too, and the answer is 2.

**Why this example?** The list changes in the middle of the walk, and the note does not.

### Brute force

Give each user a list of the other users. Then with 50 people one new face changes 50 lists, and every kind of member has to repeat that work.

### Optimal

The room keeps one list, in order of joining. A user passes its own name and the text to its room. The room first copies who shall hear, then calls each. The user knows no rule of delivery, and the room knows nothing of inboxes, so each can change alone.

```text
   «interface»                         «interface»
     Room  <------------ knows ------   Member
  join, leave                         name, receive
  broadcast, whisper                    ^      ^
     ^        ^                         |      |
     |        |                       User    Bot (the program's)
 ChatRoom   TapRoom (the program's)   say, tell, inbox
     |
     +--- 0..* Member, in order of joining
```

## Writing The Solution

Make one `ChatRoom`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) for a message and the extra space is O(m).

Common mistake: Walking through the live list while calling `receive`. As long as members only store the text it works. The first member who leaves inside `receive` makes the next one miss the message, or stops the program.

**When many objects must talk, give them one place to talk through and let that place hold the list.**
