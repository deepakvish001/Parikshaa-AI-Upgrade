The hostel laundry notes every cloth it takes and every cloth it brings back, one line each: `G room item` for given to the laundry, `R room item` for returned. The lines can come in any order.

A room is **missing** an item if it gave more pieces of it than it got back. Extra pieces that come back are ignored.

**Write the function `missing_clothes(events)`**, where `events` is a list of `(kind, room, item)`. Return a mapping from room to a list of `(item, count)` pairs, `count` being the number of missing pieces. Put the biggest count first; items with the same count stay in the order in which that room **first gave** them. A room with nothing missing must not be in the mapping.

The program around the function prints the rooms from the smallest number up.
