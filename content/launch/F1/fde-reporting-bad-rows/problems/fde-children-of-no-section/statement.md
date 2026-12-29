**Write `missing_parents(schools, sections, children, known)`**: find which children can be loaded, and which missing school, section or sibling the other rows wait for.

A block office uploads two sheets, sections and children. Yesterday every refused child gave its own message, and all meant one section that nobody had entered. The office wants to know **what is missing**.

- `schools`: the list of the district's school codes.
- `sections`: dicts with `row`, `school` and `section`.
- `children`: dicts with `row`, `id`, `school`, `section` and `sibling` (the ID of a brother or sister, or `None`).
- `known`: the IDs of children in the system from last year.

The rules:

1. A section row whose school is not in `schools` is left out. The **school** is missing.
2. A child whose school is not in `schools` is left out. The **school** is missing; say nothing about the section.
3. Any other child needs a section row with the **same school and the same section**. If there is none, the child is left out, and that section is missing, written `school/section`, like `GPS-04/B`.
4. Every other child goes in. Its `sibling`, if any, must be in `known` or be a child of this sheet that **goes in** too, above or below. If not, the child still goes in, but the sibling is missing.
5. Say nothing about the sibling of a child who is left out.

**Return a dict**:

- `load`: the row numbers of the children who go in, in sheet order;
- `missing`: one dict for each missing thing, with `what` (`school`, `section` or `child`), `value`, `sections` and `children`. The last two are the row numbers in each sheet that ask for it, in sheet order. All schools come first, then sections, then children, each group sorted by `value` as text.
