## The idea

Progress is not something to calculate in the answer. It is something the **work writes down** as it goes on. After each print the job notes what came out, and `GET /jobs/:id` only reads the note. Here the list of finished prints is that note: its length is `printed`, and at the end the list itself is the result. One place, so the two can never disagree.

## Step by step

**1. Note after the print, not before.**

```js
const tray = await print(photo);
job.prints.push({ photo, tray });
```

A number that rises before the `await` counts the photo which is still in the machine.

**2. Give numbers and not only a percent.** `printed` and `total` are facts: "2 of 3". A percent alone hides whether the last hour brought 1 print or 100.

**3. Round down.** 199 of 200 is 99.5. `Math.round` makes it 100, and the school's driver starts too early. With `Math.floor` 100 is only ever the truth.

**4. The result has its own address.** The screen asks for the state every few seconds and should get a few bytes. The list of trays is fetched once. Before the end it answers `409`: the address is right, the moment is not. Half a list with a `200` would look complete.

## Common mistakes

- Collecting trays in an object by photo name: the photo ordered twice loses one print.
- `404` for a result that is not ready. The school's program then believes that the job is lost.

## What to tell the customer

"Your office sees the number itself; ask as often as every ten seconds. When it says `done`, the list of trays is one click away."

## The whole solution

[[code-tabs]]
