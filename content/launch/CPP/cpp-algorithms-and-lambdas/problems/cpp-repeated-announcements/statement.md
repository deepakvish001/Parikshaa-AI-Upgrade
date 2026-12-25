The speaker system of a station logs every announcement as a train number and a platform. A stuck button often logs the same announcement again **right after itself**. The station master wants each such run kept only once.

**Write `int removeRepeats(vector<Call>& calls)`.** `Call` has two `int` fields, `train` and `platform`. Two calls are the same when both fields are equal. Of every run of same calls that stand next to each other, keep the first. The vector must really become shorter, and the order of the kept calls stays. Return how many calls were removed.

A call that comes again **later**, after something else, is news and stays.
