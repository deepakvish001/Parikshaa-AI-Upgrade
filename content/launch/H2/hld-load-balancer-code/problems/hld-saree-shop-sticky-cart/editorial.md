## Problem

**Keep each user on the server with the highest score among those that are up, and name the users who move.**

```text
Input        Output
12           moved nobody
up amla      moved nobody
up imli      moved nobody
up kaju      kaju
visit asha   imli
visit ravi   kaju
visit john   moved asha john
down kaju    imli
visit asha   amla
visit john   imli
visit ravi   moved asha john
up kaju      kaju
visit asha
```

`asha` and `john` live on `kaju`. When it goes down they go to different servers, each to the next best. `ravi` lives on `imli` and notices nothing. When `kaju` returns, the same 2 users come back.

## Understand The Problem

- Each user has an own order of all servers, made by the scores. It never changes.
- The user's server is the first one of this order that is up.
- The answer depends only on who is up now, not on what happened before.

> **Note:** No table of users has to be shared between balancers. Two of them with the same list of servers give the same answer.

## Coming Up With The Solution

### Example 1: 3 servers, 1 user

The scores of `u` are 50 with `a`, 90 with `b` and 70 with `c`. All are up: `b`. Now `a` goes down: still `b`, nobody moves. `b` goes down: `c`. `a` comes up: 50 is less than 70, still `c`. `b` comes up: 90 wins, back to `b`.

**Why this example?** Of the 4 changes only 2 move the user, exactly those that touch the user's own best server.

### Brute force

For each change work out every user's server twice, before and after, over all servers. It is right, but it asks thousands of users whom the change cannot touch.

### Optimal

Keep a dict of each known user's server, in the order of first visits. `down` picks out the users of the lost server and lets only them choose again. `up` compares 2 scores a user: the new server's and the present one's. Put score and name into one pair, so that a tie is settled in the same way everywhere.

## Writing The Solution

Make one `Sticky`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(u) per up, O(u + v · s) per down with v users on the lost server and the extra space is O(u + s).

Common mistake: Taking the hash modulo the number of servers. When 4 servers become 3, about 3 of 4 users move, and carts on healthy servers are lost as well.

**Let the loss of a server touch only its own users, and let them spread over all the others.**
