## Samasya

**Har prop code ke kitne pieces issue hue par laute nahi?**

```text
Input        Output
1            ART-0003:1 CAM-0012:1
3 1
|CAM-0012|
|ART-0003|
|CAM-0012|
|CAM-0012|
```

`CAM-0012` do baar issue aur ek baar return, to ek piece bahar. `ART-0003` ek baar issue hua aur lauta nahi. Sort mein `ART`, `CAM` se pehle.

## Samasya samjho

- Alag typing ek hi code ho sakti hai, isliye raw text milana bekaar hai.
- Registers mein pieces hain, isliye ginti matter karti hai, sirf hona nahi.

> **Note:** extra returns se kabhi negative line nahi banti.

## Hal tak pahuncho

### Example 1: do spellings, do pieces

Issued `pr-8` aur ` PR - 008`; returned `Pr-0008`. `-` par split karke har aadhe ko strip karo: (`pr`, `8`), (`PR`, `008`) aur (`Pr`, `0008`). Capital letters aur `zfill(4)` se teeno `PR-0008` ban jaate hain. Do issue minus ek return, bacha 1.

**Kyun ye example?** jaisa type hua tha waisa ek bhi line match nahi karti thi.

### Brute force

Har line plain Python se saaf karo aur dictionary rakho jo issue par ek jode aur return par ek ghataye. Yahan speed same hai; seekhna ye hai ki wahi safai poore columns par karni hai.

### Optimal

Ek helper likho aur dono registers ke liye wahi use karo, taaki dono alag na ho jaayein. Wo `expand=True` se split karta hai, dono halves strip karta hai, department ko upper aur number ko `zfill(4)` karta hai. Har register ko `value_counts` se gino, `sub(..., fill_value=0)` se ghatao, positive rakho aur `sort_index` karo.

## Code likho

Input padho, `still_out` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: poore code par `zfill` chalana, ya sirf kinaare strip karke hyphen ke paas spaces chhod dena.

**Compare karne se pehle dono taraf ko ek jaisa banao.**
