Ek parcel company har parcel ko `d` whole numbers se batati hai (jagah, wazan, size waghera) aur har depot ko bhi unhi `d` numbers se. Parcel us depot ko jaata hai jiska **squared distance** sabse kam ho:

$$D_{ij} = \sum_{k=1}^{d} (P_{ik} - Q_{jk})^2$$

Yahan $P_{ik}$ parcel $i$ ka number $k$ hai aur $Q_{jk}$ depot $j$ ka number $k$.

**`nearest_depot(parcels, depots)` likho.** `parcels` `(n, d)` shape ka `int64` array hai aur `depots` `(m, d)` shape ka `int64` array. Length `n` ke do arrays return karo: har parcel ka depot number, `0` se gina hua, aur us tak ka squared distance. Agar kai depot barabar paas hon, to **sabse chhota number** lo. Inputs ko mat badalna.

Ek din mein 20000 parcels, 1000 depots aur `d = 8` ho sakte hain. Tab `(n, m, d)` shape ke ek array ko lagbhag 1.3 GB chahiye, jo judge ki memory se zyada hai, aur saare pairs par plain Python loop bahut dheema hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
