## Samasya

**Aisa run likho jo kisi bhi call mein mar sake, aur agla run file theek karke aage badhe.**

```text
Input
2
{"pages": [[{"no": "L-1", "title": "Songs"}, {"no": "L-2", "title": "Star tables"}], [{"no": "L-5", "title": "Boat plans"}]], "cuts": []}
{"pages": [[{"no": "L-1", "title": "Songs"}], [{"no": "L-5", "title": "Boat plans"}]], "cuts": [{"in": "page", "nth": 1}]}

Output
{"file": ["L-1", "L-2", "L-5"], "morning": 0, "too_many_pages": false}
{"file": ["L-1", "L-5"], "morning": 0, "too_many_pages": false}
```

Case 1 mein kuch nahi bigadta. Case 2 mein pehla page do baar maanga jaata hai, jiski ek cut ijaazat deta hai.

## Samasya samjho

- `append` ke baad aur `save` se pehle file ko note se zyada pata hai. Sahi note hai.
- `finished` ek alag field hai: cursor `None` ka matlab pehla page bhi hai aur ant bhi.
- `keep` baar baar karne se nuksaan nahi, isliye repair ke beech ka cut kuch nahi bigaadta.

> **Note:** Database ho to rows aur note ko ek hi transaction mein rakho, phir ye poora sawaal hi khatam.

## Hal tak pahuncho

### Example 1: do pages, `[1, 2]` aur `[3, 4]`, aur `4` likhte waqt ek cut

Note kehta hai cursor `p1`, 2 rows. File mein 1, 2, 3 hain. Agla run use 2 rows tak kaatta hai, `p1` maangta hai, 3 aur 4 likhta hai, aur save karta hai: 4 rows, finished.

**Kyun ye example?** File mein ek aisi row hai jo note ko nahi pata, aur isi haalat mein records do baar dikhte hain.

### Brute force

Bijli na jaaye to page dar page append karte jaate. Har cut ke baad bhi file wahi honi chahiye, isliye tulna isi tasveer se karo.

### Optimal

Note load karo. Finished ho to return karo. File ko note ki rows ki ginti tak kaato. Phir har page ke liye: maango, append karo, aur agla cursor, rows ki nayi ginti aur ye aakhri page tha ya nahi, save karo. Ek cut se zyada se zyada ek page jaata hai.

## Code likho

Input padho, `run_export` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) per case besides the pages asked for twice hai aur extra space O(1) besides one page hai.

Aam galti: Cursor pehle save karna, kyunki wo zyada surakshit lagta hai. Tab ek cut page kho deta hai, aur baad ke kisi run ko pata nahi chalta.

**Pehle likho, phir note karo, aur bharosa sirf note par.**
