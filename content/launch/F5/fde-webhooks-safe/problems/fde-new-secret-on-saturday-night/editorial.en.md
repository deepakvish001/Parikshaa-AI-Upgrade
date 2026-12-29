## The idea

Two companies can never change a secret at the same second. Between the two changes, one side still signs with the old one. So the receiver takes **both for a limited time**: first we learn the new secret, then the sender changes, then the old one ends. Nobody has to stay awake, and no message is lost.

## Step by step

**1. One place for "what counts now".** `secretsNow()` reads the file and leaves out an old secret whose day is over. Every route uses it, so no route can forget the time.

**2. The change.** The current secret moves into `old`, with its end and a counter at 0. Whatever was in `old` before is written over, so there are never three.

**3. The second press.** Without the `409`, the new secret would become its own old one, and the real old one would be gone. The collector still signs with that one: last year's fault again, only better hidden.

**4. Try the current one first.** Only a message that needs the old secret raises `events`. The treasurer looks at this number on Sunday evening. If it no longer grows, the collector has changed.

**5. Ending it now.** The clerk knows the old secret. As soon as the collector has changed, `DELETE` closes the door, without waiting for the 24 hours.

## Common mistakes

- Keeping the time in a `setTimeout`: a restart forgets it, and the old secret lives for ever.
- Showing the secret in `GET /office/secret` "to be helpful". It then stands in browsers, screenshots and logs.

## What to tell the customer

"Enter the new secret on Saturday. The old one works until Sunday 20:30. When the counter stands still, press *End now*. If the collector is not ready by then, call us before 20:30."

## The whole solution

[[code-tabs]]
