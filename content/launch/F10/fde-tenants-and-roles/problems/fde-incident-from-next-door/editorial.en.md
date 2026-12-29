## The idea

An id is no secret: whoever has 3 will try 4. So after every "find by id" comes the question whose it is. And the answer itself must be silent. `403` or `409` for the neighbour's number says "this number exists"; with a loop from 1 to 5,000 one counts the incidents of the whole city. **Not mine and not there look the same.**

## Step by step

**1. One question for both kinds of record.**

```js
const ifMine = (req, record) => (record?.society === req.person.society ? record : undefined);
```

A missing record and a neighbour's record both become `undefined`, so the line below them, the `404`, cannot tell them apart.

**2. Before every other rule.** Whether it is closed is asked only about a record that is mine. In the other order the neighbour's closed incident answers `409`.

**3. Ids in the body.** `POST /reports` brings a list. Each of them goes through the same function, and all of it happens before `addReport`: a refused report leaves nothing behind.

**4. What was made from it.** A report holds the text of the incidents, so it needs the same guard as they do.

## Common mistakes

- **Only `GET` is repaired**, since the report spoke of reading. Closing and changing are worse.
- **Leaving out the foreign ids quietly.** The guard believes that five incidents went to the police, and three did.

## At the customer

Say it so: "We tried every address with your neighbour's numbers, and each one answered as if the number did not exist." That is a test you can keep and run at each release.

[[code-tabs]]
