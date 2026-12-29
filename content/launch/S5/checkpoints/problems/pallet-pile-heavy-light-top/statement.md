Run a pile where you can add on top and take out the top, the heaviest or the lightest item.

Items above a removed one slide down and keep their order. There are `q` operations:

- `put w`: place a pallet of weight `w` on top.
- `top`: take out the top pallet.
- `heavy`: take out the heaviest; among equals, the one nearest the **top**.
- `light`: take out the lightest; among equals, the one nearest the **bottom**.

**For every `top`, `heavy` and `light`, report the weight taken out**, or `-1` if the pile is empty.

Write the function `palletPile(ops)` (in Python and C: `pallet_pile`) that returns these reports in order.
