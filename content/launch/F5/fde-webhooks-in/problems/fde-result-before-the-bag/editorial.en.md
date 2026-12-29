## The idea

Two systems tell us about the same bag, and neither waits for the other. That a result names a bag we do not know is therefore no error; it is early. `404` tells the lab "this is wrong", and it gives up. `202` says "I have it, and will finish when I can". From then on the result is **our** duty, so it needs a place to wait, someone who takes it out, and a list where support can see what has waited too long.

## Step by step

**1. A list for each bag.** `waiting` goes from the bag to all of its results. One bag gets several, so a single place for each bag would lose all but the last.

**2. The bag arrives, and takes what is its own.** `POST /bags` adds the bag, then the waiting results in their order, then removes the entry. `addBag` itself says whether the bag was new, so no separate look is needed.

**3. The gap between looking and keeping.** `findBag` takes 60 ms. In that time the bag can come in, look into `waiting`, find nothing and be done. Then the result is put down to wait for a bag that is already there, and nobody will ever come for it. The cure is to let one piece of work run at a time:

```js
const mine = last.then(work);
last = mine.catch(() => {});
```

Another good way: put the result into `waiting` first, then look for the bag, and take it out again if the bag is there.

**4. Each `id` once.** It is noted for waiting results also. The lab repeats most of all when it hears nothing final.

## Common mistakes

- Making an empty bag from the result. Later the camp's sheet meets a bag without a camp, and a wrong number in a result makes a bag that does not exist.
- `404` in the hope that the lab tries long enough.
- No list of what waits. A misspelt bag number waits for ever; tell support to look at everything older than two days.

## The whole solution

[[code-tabs]]
