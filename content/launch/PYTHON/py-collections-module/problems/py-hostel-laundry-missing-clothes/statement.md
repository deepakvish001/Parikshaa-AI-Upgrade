Find the clothes each room sent to the laundry and did not get back.

**Write `missing_clothes(events)`**, where `events` is a list of `(kind, room, item)`, in any order. A line `G room item` means given (kind `G`), `R room item` means returned (kind `R`).

A room is **missing** an item if it gave more pieces than it got back. Extra pieces that come back are ignored.

**Return a mapping** from room to a list of `(item, count)` pairs, `count` being the missing pieces. Biggest count first; equal counts stay in the order the room **first gave** them. A room with nothing missing must not be in the mapping.

The program prints the rooms from the smallest number up.
