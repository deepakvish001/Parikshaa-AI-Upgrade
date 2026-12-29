Share one text account fairly between several offices, minute by minute.

A district's offices use one account of `limit` texts a minute. The school office put 40,000 exam notices into the line, and the flood office's twelve warnings behind them went out much later.

**Write the class `Sharer(limit, offices)`.** `offices` is a list of `{"name": ..., "most": ...}`; `most` is the largest number of texts that this office may send in one minute.

**`minute(new)`** is called once for each minute. `new` is a dict from an office's name to the number of its new texts; an office that is missing has none. Texts that do not go out wait for the next minute.

An office **can use** the smaller of two numbers: its waiting texts, the new ones included, and its `most`.

1. If `limit` is enough for all that the offices can use, everybody gets that.
2. Otherwise find the largest whole number `L` such that `limit` is enough to give every office `L` texts, or all it can use if that is less. Give that.
3. Texts of `limit` that are left over go out one each to offices that can use more than `L`: first to the office that has sent the fewest texts in all minutes before this one; if equal, to the one that comes first in `offices`.

**Return a dict with the number of texts that go out in this minute for every office**, `0` included.
