A farmer writes down the temperature of every day. Days are numbered from `1`. For a stretch of days from `l` to `r`, both included, she wants to know:

- the **coldest** day; if several are equally cold, the **earliest** of them, when the frost began;
- the **hottest** day; if several are equally hot, the **latest** of them, whose heat the crop still feels.

**Write `Report report(const vector<int>& temps, int l, int r)`.** `temps[0]` is day `1`. `Report` has two `int` fields, `coldDay` and `hotDay`, both holding day numbers of the whole record.
