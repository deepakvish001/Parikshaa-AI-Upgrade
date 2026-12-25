A courier company has `n` hubs and `m` two-way routes between them. Hubs that can reach each other through routes form one **zone**. A hub with no route is a zone on its own.

A zone has a **ring** if a van can start at one of its hubs, drive along one or more routes without using any route twice, and come back to that hub.

**Count the zones that have a ring.** A zone with many rings still counts once.

Write the function `ringZones(n, roads)` (in Python and C: `ring_zones`) that returns this count.
