A post office prices the bags of parcels that people bring to the counter. One parcel costs `10` rupees for every `100` grams, and a part of `100` grams counts as a full one.

**Write two exception classes and one method.**

- `HeavyParcelException` is a **checked** exception. A parcel heavier than `limit` causes it, with the message `over by D`, where `D = weight - limit`.
- `BadWeightException` is an **unchecked** exception. It extends `IllegalArgumentException`. A weight of `0` or less causes it, with the message `bad weight W`.
- `static int bagTotal(int[] weights, int limit)` returns the total price of the bag. It looks at the parcels from left to right. The first wrong parcel ends the bag: its exception leaves the method. Declare what Java asks you to declare.

The program around them is written for you. For a good bag it prints `total T`. For an error it prints `checked` or `unchecked`, the class name and the message.
