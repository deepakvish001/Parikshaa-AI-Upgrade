Worked examples 1 to 3 sit in the sections on the template, on mid and loops, and on the library. Here they stand side by side with **worked example 4**, which reads its input, so you can try your own data.

| example | question | what it shows |
|---|---|---|
| 1: Nagpur junction | find train and ticket numbers, count probes | the template, and at most 20 probes for 1000000 values |
| 2: 3 traps | the middle of 2 big numbers; 2 broken loops | overflow, a loop that never ends, a loop that misses the last cell |
| 3: Kota mock test | bounds, counts and `Arrays.binarySearch` on duplicates | iterators − `begin()`, −(insertion point) − 1, our own `lowerBound` |
| 4: courier PIN directory | look up towns by PIN | the template on records, compared on 1 field |

**Worked example 4.** A courier app keeps n records `PIN town`, sorted by PIN, and answers q lookups. For each PIN it prints the town, or `unknown`. At the end it prints the total number of probes and how many records a scan from the left would have read.

The input is n, then n lines with a PIN and a town, then q, then q PINs, 1 per line. The sample has 14 records, from 110001 New-Delhi to 800001 Patna, and 6 lookups. The search compares **only the PIN**. In C++ each record is a `pair<int, string>` and the template reads `rec[mid].first`. In Java the PINs and the towns are 2 parallel arrays, `pin[]` and `town[]`, and the template runs on `pin[]` and then reads `town[at]`. This is a common pattern: search on the key, then use the index to reach the rest of the record.

Take PIN 452001. The first middle is index 6, 400001 Mumbai, which is smaller, so the search goes right. Index 10 is 600001 Chennai, larger, so it goes left. Index 8 is 500001 Hyderabad, larger again. Index 7 is 452001 Indore: found, after 4 probes. A scan would have read 8 records.

The 6 lookups take 23 probes in all, against 55 reads for a scan. With 14 records the gain is small. With 10^5 records and 10^5 lookups it is the gap between about 1.7 · 10^6 probes and up to 10^10 reads.

Try your own input: a PIN smaller than all of them, 1 record only, or a lookup for every record. Also try an **unsorted** list and watch the search report `unknown` for a PIN that is there.
