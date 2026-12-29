**Write `async def weigh_all(n, weigh)`.** `weigh(i)` is a coroutine that weighs parcel `i` (parcels are numbered `0` to `n − 1`) and returns its weight in grams; different parcels need different times. Start **all** of them together, in the order `0, 1, ..., n − 1`, and return a list in which position `i` holds the weight of parcel `i`.

The program around your function is written for you. It notes the order in which the scales finish and the largest number of parcels that were being weighed at the same moment.
