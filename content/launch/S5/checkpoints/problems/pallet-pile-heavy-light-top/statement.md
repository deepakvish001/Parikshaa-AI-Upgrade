A biscuit factory in Kanpur keeps loaded pallets in one tall pile. A special lift can take a pallet out from anywhere in the pile. The pallets above it slide down and keep their order.

You get `q` operations, one after another:

- `put w`: place a pallet of weight `w` on top.
- `top`: take out the pallet on top.
- `heavy`: take out the heaviest pallet. If several are equally heavy, take the one nearest the **top**.
- `light`: take out the lightest pallet. If several are equally light, take the one nearest the **bottom**.

**For every `top`, `heavy` and `light`, report the weight of the pallet taken out**, or `-1` if the pile is empty.

Write the function `palletPile(ops)` (in Python and C: `pallet_pile`) that returns these reports in order.
