Sort the parcels table into the postman's loading order.

`parcels` has the columns `pid` (parcel number), `beat` (the number of the area it goes to) and `grams` (its weight).

A smaller `beat` comes first. Inside one beat the **heavier** parcel comes first. No two parcels have both the same beat and the same weight.

**Write the function `loading_order(parcels)`.** **Return the table** with its rows in this order.

The program reads many test cases, calls your function once for each and prints the parcel numbers.
