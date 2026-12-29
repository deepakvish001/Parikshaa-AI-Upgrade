**Write the classes `CityZone` and `StateZone` and rewrite `ShippingDesk`**, so that the desk can send a parcel to any zone, even one whose class you have never seen.

The starter's `ShippingDesk` knows two zones by name and has their prices inside. It has no place for a third.

The interface `Zone` is given: `name()`, and `charge(grams)`, the price in rupees for a parcel of `grams` grams.

- `CityZone(name, flat)`: `flat` up to 5000 grams (5000 included), twice `flat` above that.
- `StateZone(name, first, step)`: `first` for the first 500 grams, and `step` more for every further 500 grams or a part of them. So 500 grams cost `first`, 501 grams cost `first + step`.
- `ShippingDesk()` starts **without any zone** and has three methods:
  - `addZone(zone)` adds a zone and returns true. When the desk has a zone of this name already, it changes nothing and returns false.
  - `charge(name, grams)` returns the price in the zone of this name, or `-1` when there is no such zone.
  - `cheapest(grams)` returns the name of the zone with the lowest price for this parcel. On a tie the zone added earlier wins. Without zones it returns `none`.

The program around your classes adds zones of its own class `HillZone`. Their price goes up when it rains, also after they were added. So ask a zone for its price every time.

In Python the method is `add_zone`.
