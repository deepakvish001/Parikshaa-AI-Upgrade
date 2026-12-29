## Problem

**Keep the steps of an order in one place, and let each way of sending make its own carrier.**

```text
Input                Output
5                    6050
send road 2500 100   750
send water 3000 50   2350
send air 400 100     6050
spent road           1
orders water
```

Three truck trips of 2000 and the paper make 6050. The boat needs one trip and the plane one, so they cost 750 and 2350.

## Understand The Problem

- `send` is the fixed process: refuse, make, repeat the trips, write down.
- `createCarrier` is the part that varies, and it is called once for each order.
- A `Plane` remembers its load, because its price depends on it. A `Truck` need not.

> **Note:** `send` is a template method, and the step inside it that makes an object is a factory method. The two often come together.

## Coming Up With The Solution

### Example 1: medicine for two villages

Send 450 kg by air over 10 km. The first trip takes 400 kg and costs 150 and 800, the second takes 50 kg and costs 150 and 100. With 50 for the paper that is 1250.

**Why this example?** The rest on the last trip shows why `load` must get the real weight.

### Brute force

Write three classes with the same loop, or one loop with an `if` for the way. The output is right for road, water and air. The program's drone finds no branch, and a change in the paper fee has to be made three times.

### Optimal

The base class holds `send` and the two counters. Its only question is `createCarrier()`, and everything after that goes through `Carrier`. A subclass is one line. The rules of price and size sit in the carriers.

```text
  Dispatch (abstract)  ----- uses ----->  «interface» Carrier
  send(kg, km)                             capacity, load
  orders, spent                            travel, unload
  createCarrier()  <- left open             ^
     ^                                      |
     +-- RoadDispatch  ----- makes -----> Truck
     +-- WaterDispatch ----- makes -----> Boat
     +-- AirDispatch   ----- makes -----> Plane
     +-- DroneDispatch ----- makes -----> Drone
         (the program's)
```

## Writing The Solution

Make one `Dispatch`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(kg / capacity) for an order and the extra space is O(1).

Common mistake: Making the carrier in the constructor or keeping the first one. Then two orders share one object, and something left on board travels into the next order.

**Fix the steps in the parent and let the children bring the part.**
