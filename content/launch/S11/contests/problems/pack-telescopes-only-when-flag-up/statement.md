**Find an order that packs all `n` telescopes, or report that no such order exists.**

- There are exactly `n` sync cables. Each joins two different telescopes, no two join the same pair, and every telescope is connected to every other through the cables.
- Each telescope has a flag, up (`1`) or down (`0`).
- **A telescope can be packed only while its flag is up.**
- When it is packed, its cables are removed, and every telescope that was joined to it and is still standing flips its flag.
