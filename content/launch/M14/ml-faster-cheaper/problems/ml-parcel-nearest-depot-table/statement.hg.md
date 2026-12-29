Har parcel ko sabse chhoti squared doori wale depot se jodo, memory khatam kiye bina.

**`nearest_depot(parcels, depots)` likho.** `parcels` `int64` `(n, d)`, `depots` `int64` `(m, d)`:

$$D_{ij} = \sum_{k=1}^{d} (P_{ik} - Q_{jk})^2$$

$P_{ik}$ parcel $i$ ka number $k$ hai, $Q_{jk}$ depot $j$ ka.

**Length `n` ke do arrays return karo:** har parcel ka depot number (`0` se) aur usse squared doori. Tie: **sabse chhota number**. Inputs ko mat badalna.

Ek din mein 20000 parcels, 600 depots aur `d = 8` ho sakte hain. Ek `(n, m, d)` array ko lagbhag 768 MB chahiye, judge ke 512 MB se zyada, aur saare pairs par seedha Python loop bahut slow hai.
