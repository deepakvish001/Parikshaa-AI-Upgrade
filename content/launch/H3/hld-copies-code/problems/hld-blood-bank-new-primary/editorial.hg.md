## Samasya

**Kuch servers ke logs ko crashes ke beech sambhaalo, har baar sabse achha log chuno, aur batao ki is chunaav ki keemat kya hai.**

```text
Input              Output
13                 taken
Main North South   taken
write a1           taken
write a2           South drops -
write a3           North drops -
copy South 1       Main down, primary North, lost a3
copy North 2       taken
crash Main         South drops -
write b1           Main up
copy South 5       Main drops a3
back Main          South drops -
copy Main 1        log a1 a2 b1
copy South 1
log
```

`North` ke paas 3 me se 2 writes hain aur `South` ke paas sirf 1. `North` ko promote karne par `a3` khota hai; `South` ko karte to `a2` bhi jaata.

## Samasya samjho

- Peeche chal raha replica nuksaan karata hai, chahe primary `taken` keh chuka ho.
- Purana primary aise writes ke saath laut-ta hai jinke peeche ab koi nahi. Wo uske agle `copy` par jaate hain.
- `back` aur us `copy` ke beech uska log lamba dikhta hai, aur yahi khatarnaak pal hai.

> **Note:** Lost gina gaya write phir dikh sakta hai agar sirf purana log bacha ho. Niyam ye hone deta hai; primary ka log hi sach hai.

## Hal tak pahuncho

### Example 1: lamba banaam naya

Purane primary ke paas `x y z` hain, sab term 1 ke. Naya `x` ke saath promote hua aur term 2 me `p` liya; teesre server ne `x p` copy kiya. Purane ke wapas aate hi naya primary crash hota hai. Lambai 3 aur 2 hai, aakhri terms 1 aur 2. Teesra server jeetta hai, aur kuch nahi khota.

**Kyun ye example?** Sirf lambai dekhte to `y z` laut aate aur `p`, jo naya write hai, chala jaata.

### Brute force

Har write ko ek node banao jo apne se pehle wale ko point kare. Tab log ek path hai, aur nuksaan wo hai jo ek path me hai aur doosre me nahi. Saaf hai, par har sawaal par poore paths chalta hai.

### Optimal

Term aur item ke pairs rakho. Log ka rank pehle aakhri term, phir lambai hai, aur servers ke kram par Python ka `max` barabari me pehle ko rakhta hai. Ek helper common shuruaati hissa ginta hai; `copy` usse kaat-ta hai, aur promotion usse nuksaan ki list banata hai. Crash hue primary ka log bacha kar rakho, kyunki promotion bahut baad me bhi ho sakta hai, jab koi wapas aaye.

## Code likho

Ek `Group` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length of the log) per copy or promotion hai aur extra space O(servers × log) hai.

Aam galti: Winner ki lambai ke baad ka sab kuch lost maan lena. Ye tabhi sahi hai jab winner ka log purane log ka hi hissa ho.

**Naya lambe se jeetta hai, aur do logs ka common shuruaati hissa hi wo hai jis par dono sehmat hain.**
