A courier office has `n` parcels standing in a line. Each has a code, a flag `ready` and a flag `express`.

The loader rebuilds the line in three groups:

1. parcels that are ready and express,
2. parcels that are ready and not express,
3. parcels that are not ready (express or not).

**Inside each group the parcels keep their old order.**

**Write the function `arrange(line)`.** It reorders the `vector<Parcel>` in place and returns a `pair<int, int>`: the size of group 1, and the number of all ready parcels. The program around it reads the parcels and prints your result.
