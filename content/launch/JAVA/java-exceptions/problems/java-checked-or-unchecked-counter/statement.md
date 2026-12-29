Write two exception classes and one method that prices a bag of parcels. One parcel costs `10` rupees for every `100` grams, a part of `100` grams counting as full.

- `HeavyParcelException` is a **checked** exception, for a parcel heavier than `limit`, with message `over by D`, where `D = weight - limit`.
- `BadWeightException` is an **unchecked** exception extending `IllegalArgumentException`, for a weight of `0` or less, with message `bad weight W`.
- `static int bagTotal(int[] weights, int limit)`: the total price of the bag. Look at parcels left to right; the first wrong one ends the bag and its exception leaves the method. Declare what Java asks you to.

The program prints `total T`, or for an error `checked` or `unchecked`, the class name and the message.
