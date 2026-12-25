## Samasya

**Har exchange village ke liye ek path muft karne ke baad cable ka bill batao.**

```text
Input   Output
5 2     1 5 4 3 1
1 2 4
2 3 1
2 4 3
4 5 2
```

Exchange village 1 me ho to roads ke peeche chaar, ek, do aur ek village hain, to 2, 1, 1 aur 1 cables chahiye.

## Samasya samjho

- Road par cables ki ginti exchange se door wali taraf par depend karti hai.
- Muft path exchange se shuru hota hai aur sabse zyada bachana chahiye.
- Sabse zyada bachana aur sabse door jaana ek baat nahi.

> **Note:** Best path leaf tak jaata hai, kyunki kisi road ka bill negative nahi hota.

## Hal tak pahuncho

### Example 1: teen ki line

Villages 1, 2, 3 line me lo, roads 4 aur 6, K = 2. Village 1 se dono roads ko ek cable chahiye, yaani 10, aur muft path dono cover karta hai, bacha 0. Village 2 se roads ke 4 aur 6 lagte hain, path 6 leta hai, bacha 4.

**Kyun ye example?** Isse dikhta hai ki path exchange se dono taraf nahi ja sakta.

### Brute force

n exchanges me se har ek ke liye tree search karke best path chuno. 40000 villages par ye billions of steps hai.

### Optimal

Tree ko village 1 par root karo. Har road ko neeche ka daam neeche ke size se milta hai, aur upar ka daam baaki villages se. Root ka total neeche ke daamon ka sum hai. Exchange ko child par le jaane se ek neeche wale daam ki jagah upar wala aata hai. Muft path r se sabse bade bill wala path hai. Har village ke liye neeche ki do best branches rakho. Phir root se neeche chalo: parent wala path upar ka daam jama parent ke upar wale path aur uski wapas na aane wali best branch me se bada hai.

## Code likho

Input padho, `exchangeCosts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:free-duct-route-from-every-exc-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: dono directions me ek hi daam lagana, ya parent wale path ko wapas child me jaane dena.

**Jab edge ka kharcha direction se badalta hai, to dono daam rakho aur aam tarah reroot karo.**
