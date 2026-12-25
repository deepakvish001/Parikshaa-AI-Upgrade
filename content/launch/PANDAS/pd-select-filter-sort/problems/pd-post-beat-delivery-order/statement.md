A post office has a table `parcels` with the columns `pid` (parcel number), `beat` (the number of the area it goes to) and `grams` (its weight).

The postman wants the parcels of a smaller `beat` first. Inside one beat he wants the **heavier** parcel first. No two parcels have both the same beat and the same weight.

**Write the function `loading_order(parcels)`.** Return the table with its rows in this order.

The program reads many test cases, calls your function once for each and prints the parcel numbers.
