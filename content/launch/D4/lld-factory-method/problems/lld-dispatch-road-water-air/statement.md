**Write the base class `Dispatch`, its subclasses `RoadDispatch`, `WaterDispatch` and `AirDispatch`, and their carriers `Truck`, `Boat` and `Plane`.** A relief store sends goods always in the same steps; only the carrier is different.

The interface `Carrier` is given:

- `capacity()`: the most kg on one trip
- `load(kg)`: puts `kg` on board
- `travel(km)`: makes the trip and returns its cost in rupees
- `unload()`: takes everything off

The carriers, all without constructor arguments:

- `Truck`: capacity `1000`, a trip costs `20` for each km.
- `Boat`: capacity `3000`, a trip costs `300` and `8` for each km.
- `Plane`: capacity `400`, a trip costs `15` for each km and `2` for each kg on board.

`Dispatch` has:

- `createCarrier()`: returns a new carrier. `Dispatch` leaves it open; each subclass makes its own: road `Truck`, water `Boat`, air `Plane`.
- `send(kg, km)`: one order. If `kg` is `0`, it returns `-1`, makes no carrier and changes nothing. Otherwise it calls `createCarrier()` **once**, then repeats `load`, `travel`, `unload` until all goods are there. Each trip takes as much as fits, and the last one takes the rest. It returns the cost of all trips and `50` for the paper of the order.
- `orders()`: how many orders were sent, without the refused ones.
- `spent()`: the sum of what `send` returned for them.

The program has a subclass of its own, `DroneDispatch`. Its carrier writes down every call, in order.

In Python the method is `create_carrier`.
