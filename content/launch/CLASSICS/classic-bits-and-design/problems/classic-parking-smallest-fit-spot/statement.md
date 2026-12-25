A district hospital has `n` parking spots numbered `1` to `n`. Each spot has a size: `1` (bike), `2` (car) or `3` (ambulance). All spots are empty at the start. A vehicle fits a spot of its own size or a larger one.

**Handle the events in order and print one number for each.**
- Vehicle `v` of size `s` arrives: among the free spots that fit, choose the **smallest size**, and among those the **lowest number**. Park it and print the spot number, or `-1` if no free spot fits (the vehicle goes away).
- Vehicle `v` leaves: free its spot and print that number. If `v` is not parked now, print `-1`.

Write the function `parking(spots, events)` that returns the list of numbers.
