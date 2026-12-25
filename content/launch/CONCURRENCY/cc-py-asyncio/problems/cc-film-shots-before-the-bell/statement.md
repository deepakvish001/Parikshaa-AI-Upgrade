A film unit has `n` shots to take, numbered `0` to `n-1`, and `k` cameras. When the light goes, someone rings a bell: the `asyncio.Event` called `bell` is set.

**Write `async def shoot(n, k, take, bell)`** that returns a list with one entry for every shot.

- `await take(i)` takes shot `i`. **At most `k`** takes run at once; shots start in the order of their numbers, each as soon as a camera is free.
- If the take returns a number, that is the entry. If it raises `Spoiled`, the entry is `"spoiled"`, and the other shots go on.
- When the bell is set, **cancel** the running takes: their entry is `"cut"`. Shots not started never start: their entry is `"never"`. If the bell is already set when `shoot` is called, no shot starts.
- A cancelled take still needs a moment to free its camera. Return only when **every camera is free**.
- If all shots are over before the bell, return at once. The bell may never ring.

The program moves its own clock, with no real waiting. At the bell's time, takes that end at that moment finish first and free cameras take new shots; then the bell is set.
