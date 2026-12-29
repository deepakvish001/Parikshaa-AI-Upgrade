Summarise, for each city, a loading sheet that has one line for every (parcel, train) pair with the same city. A parcel can go by **any** train that stops at its city.

- `parcels` is a DataFrame with columns `parcel`, `city`, `weight`. Parcel numbers are different from each other.
- `trains` is a DataFrame with columns `train`, `city`: one row says that this train stops at this city. The same row may appear twice; it is still one stop.

**Write `loading_sheet(parcels, trains)`.** **Return a DataFrame** with one row for every city that has at least one parcel **and** at least one train, with these columns in this order:

- `city`
- `parcels`: how many parcels wait for this city
- `trains`: how many different trains stop there
- `lines`: how many lines of the loading sheet belong to this city
- `weight`: the total weight of the parcels of this city, **each parcel counted once**

Order the rows by `lines`, largest first. Cities with equal `lines` come in alphabetical order. The program around your function prints the rows.
