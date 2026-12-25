On a film set every reel is checked with its own camera. The camera must be switched off when the check ends, even if the director stops it.

**Write two classes.**

`Camera(studio, reel)` is used with `async with`. On entry it does `await studio.switch_on(reel)` and gives back the handle that this returns. On exit it does `await studio.switch_off(handle)`. An exception raised inside the block must still reach the code outside.

`Takes(read)` is used with `async for`. `await read()` returns the next number on the tape:

- a positive number is a good take: hand it out;
- `0` is a spoiled take: skip it;
- `-1` is the end of the reel: the loop ends. Numbers after it belong to another film, so **never call `read` again**, even if someone asks this object for one more take.

The program around your classes checks all reels at the same time. The director stops a reel at once when a good take equals that reel's stop number. After a loop that ends by itself, it asks the same `Takes` object twice more.
