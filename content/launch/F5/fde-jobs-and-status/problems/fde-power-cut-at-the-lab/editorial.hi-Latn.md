## Idea

Bijli jaane ke baad do cheezein bachni chahiye: **kya karna hai** aur **kahan tak hua**. Dono hote-hote disk par jaati hain. Par "chhaapo" aur "likh lo" do jagah ke do kadam hain, aur bijli unke beech jaa sakti hai. Tab hamara note 4 kehta hai aur tray me 5 hain. In do kadmon ka koi bhi kram madad nahi karta: pehle likha to ek print kam, pehle chhaapa to ek do baar.

Raasta ye hai ki usse poochho jo jaanta hai. Har print ko banne se **pehle** ek naam do; restart ke baad machine se poochho ki is naam ka print nikla ya nahi.

## Ek-ek kadam

**1. Vaada karne se pehle save karo.** `202` ka matlab hai "aap ghar jaa sakte hain". Isliye jawab jaane se pehle job disk par hota hai.

**2. Aisa naam jo restart ke baad bhi wahi ho.** Job ki id aur order me jagah:

```js
const ref = `job ${job.id}, print ${job.printed + 1}`;
```

Random naam ya memory ki ginti agli baar kuch aur hoti, aur machine kehti "kabhi dekha nahi". Photo ka naam bhi theek nahi: ek photo ki do copies ka naam ek hi hota, aur doosri kabhi na chhapti.

**3. Pehle poochho, phir chhaapo.**

```js
if (!cameOut(ref)) await print(ref, photo);
```

Ye har print se pehle poochhta hai, sirf restart ke baad nahi. Kharcha kam hai, aur us kharab raat ke liye koi alag raasta nahi jise kabhi kisi ne aazmaya hi na ho.

**4. Start hote hi kaam shuru karo.** Server start hote hi `work()` ek baar chalta hai. Warna purane jobs disk par pade rehte hain jab tak koi naya order na de.

**5. `waiting` ke saath `working` bhi lo.** Disk par wahi state hai jo bijli jaate pal thi. Wahan "working" ka matlab sirf itna hai ki koi uspar laga hua tha.

## Aam galtiyan

- `printed` ko 0 karke job phir se shuru karna: 140 prints do baar, jaisa technician ne kiya.
- Beech me ruke har job ko `failed` likh dena. Imaandaar hai, par raat ko Retry dabane ke liye kisi ko hona padega.

## Customer se kya kahein

"Bijli aane ke baad lab apne aap wahin se chalti hai jahan ruki thi. Kuch dobara bhejne ki zaroorat nahi, aur kripya bhejiye bhi mat: double prints isi se bane the."

## Poora solution

[[code-tabs]]
