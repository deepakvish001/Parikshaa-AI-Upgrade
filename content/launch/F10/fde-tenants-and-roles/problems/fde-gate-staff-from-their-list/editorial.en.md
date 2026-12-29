## The idea

The customer already has a place where people come and go: their directory. We keep no second list. We keep one small sheet that **translates**: their word for a group into our word for a role, and our role into permissions. The routes ask only for a permission, so a new role or a renamed group changes a sheet and no code.

## Step by step

**1. One shape.** `[groups ?? []].flat()` turns a list, a single text and nothing into a list. This is no luxury: with one group left, many directories send `"Security"` and not `["Security"]`, and it happens to one guard on one day.

**2. The whole name.** After `trim` and `toLowerCase` the name is looked up in the sheet of the person's own society. On a text, `includes` asks for a piece: `"security office".includes("security")` is true, and so a wrong role is given.

**3. All roles.** The permissions of several roles are joined with a `Set`. Nobody loses anything by being in a second group.

**4. Nothing known, nothing open.** No role is an answer of its own, with a sentence the person can act on. It goes to their office, not to our support line.

## Common mistakes

- **A default role.** "Everybody is at least a guard" opens the gate book to the yoga club.
- **One sheet for all customers.** "Office" is the committee in Lotus Park; in the next society it may be the cleaning staff.
- **Our role names in their directory.** Their office will not rename groups for us.

## At the customer

Ask on the first day for the list of groups of three real people, as their system sends it. The sheet is then written in ten minutes, and the surprises are seen before the go-live.

[[code-tabs]]
