## Samasya

**Jo parts ek hi baat kehte hain unhe saath laao, numbers ko milaye bina aur kisi pump ko khoye bina.**

```text
Input
1
{"parts": [{"id": "a1", "model": "TR-20", "text": "Drain the pump and store it in a dry room."}, {"id": "b1", "model": "TR-40", "text": "Drain the pump and store it in a dry shed."}, {"id": "b2", "model": "TR-40", "text": "Close the valve before you open the cover."}], "share": 70}

Output
[{"also": ["b1"], "id": "a1", "models": ["TR-20", "TR-40"]}, {"also": [], "id": "b2", "models": ["TR-40"]}]
```

Store karne wale do paragraphs ke 9 mein se 7 runs saajhe hain. Teesre ka unke saath koi run saajha nahi.

## Samasya samjho

- Teen words ka run kram bachata hai, akele words ka set nahi.
- Naram niyam ke saath numbers ek sakht niyam hain: torque sahi hota hai ya galat, milta julta nahi.
- `models` ki wajah se "TR-40" filter wali search bhi part ko dhoondh leti hai.

> **Note:** Hazaaron parts mein koi saare jode nahi milata. Tab runs ke chhote fingerprints (MinHash) se candidates dhoondhte hain, aur ye check sirf unke liye chalta hai.

## Hal tak pahuncho

### Example 1: share 60, aur teen texts jinme har ek pichhle se thoda badla hai

Pehla rakha jaata hai. Doosre ke 70 percent runs uske saath saajhe hain aur wo judta hai. Teesre ke doosre ke saath 70 percent hain, par pehle ke saath sirf 45, isliye wo rakha jaata hai.

**Kyun ye example?** Agar wo doosre ki wajah se judta, to index mein uske liye aisa text hota jo usse mushkil se milta hai.

### Brute force

Har jode ke liye saare words phir se saaf karo aur milao. Ye sahi hai, aur wahi kaam kai baar karta hai.

### Optimal

Har part ke numbers aur runs ka set ek baar nikaalo. Rakhe gaye parts par chalo aur pehle us mein jodo jiske numbers wahi hain aur saajhe runs kaafi hain. Bina division ka check hai `100 * both >= share * all`.

## Code likho

Input padho, `merge_alike` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p * k * w) for p parts of w words and k kept ones hai aur extra space O(k * w) hai.

Aam galti: Sirf milne julne par bharosa karna. 60 words ke paragraph mein badla hua torque 3 runs ko chhoota hai, aur 90 percent wahi rehta hai.

**Milna julna words ka sawaal hai, barabar hona numbers ka, aur dono chahiye.**
