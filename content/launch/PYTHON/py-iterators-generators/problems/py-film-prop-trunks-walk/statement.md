Give the prices of all props in a film trunk, opening each inner trunk only when needed.

A trunk holds, in a fixed order, props (each with a price) and smaller trunks, which may hold more trunks. The list of a trunk is `trunk.contents`, and **every read of it counts as opening the trunk**.

**Write the generator `props(trunk)`.** It gives the prices of all props, in order: when a small trunk is met, all of its props come before the things after it. Open a trunk only when the walk reaches it, and open it once.

The program around it makes one walk, `walk = props(outer)`, and for each request takes `k` more prices from it. It prints how many it got, their sum, and the number of trunks opened so far.
