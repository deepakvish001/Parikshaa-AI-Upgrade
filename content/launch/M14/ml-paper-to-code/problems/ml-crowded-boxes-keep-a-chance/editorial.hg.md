## Samasya

**Boxes ko teen fading rules se saaf karo aur kai match limits par average precision se rules ki tulna karo.**

```text
Input                  Output
2                      2 1.50000000
1 1 hard 0.3 0.1 1     0.50000000
0.5                    3 2.03333333
3 2                    0.83333333
0 0 9 9 0.9
5 0 14 9 0.8
30 0 39 9 0.6
0 0 0 9 9
0 5 0 14 9
1 1 linear 0.3 0.1 1
0.5
3 2
0 0 9 9 0.9
5 0 14 9 0.8
30 0 39 9 0.6
0 0 0 9 9
0 5 0 14 9
```

Hard rule doosre insaan ko kho deta hai. Linear rule use kam score ke saath rakhta hai, aur AP 0.5 se 0.8333 ho jaati hai.

## Samasya samjho

- Dono siron ke pixels box ke andar hain, isliye width aur height mein plus one chahiye.
- Detection ka score wahi rehta hai jo chunte waqt tha, aur AP ki list usi se sort hoti hai.
- `value` ke barabar overlap bhi zyada gina jaata hai, aur $\tau$ ke barabar overlap match hai.

> **Note:** Linear rule limit par achanak badalta hai: limit se thoda kam overlap wale box ka score poora bachta hai. Gaussian rule mein aisa jhatka nahi, isiliye paper use laata hai.

## Hal tak pahuncho

### Example 1: teen detections, do true boxes

List hai hit, miss, hit. Precisions 1, 1/2 aur 2/3 hain. Aage ki sabse achhi value pehle hit par 1 aur aakhri par 2/3 hai: AP = (1 + 0.6667) / 2 = 0.8333.

**Kyun ye example?** Beech ka miss dikhata hai ki precision is jagah se ant tak dekhi jaati hai, sirf yahin nahi.

### Brute force

Har pick ke baad intezaar karte boxes ki list naye overlaps ke saath dobara banao, aur har hit ke liye aage ki saari precisions dekho. Chhoti images ke liye theek, bahut saari ke liye dheema.

### Optimal

Ek image ki ek overlap table se factors ki ek table banti hai. Current scores ka array rakho, uska maximum lo, chuni hui row se guna karo, aur chune ya hataye boxes ko -1 karo. AP ke liye class ki saari detections ko ek baar stable sort karo. Overlap table se sabse achha khaali truth lo aur kaam aane par uska column mita do. Ant se running maximum aage ki sabse achhi precision deta hai.

## Code likho

Input padho, `soft_nms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(images · C · n^2 + q · detections · g) hai aur extra space O(n^2) hai.

Aam galti: Boxes ko ek hi baar sort karna. Kam hua box kisi kamzor box se peeche ja sakta hai, aur tab wo bahut jaldi chuna jaata aur doosron ko galat kam karta.

**Padosi ko turant bahar mat phenko: uska score kam karo aur faisla ranking par chhodo.**
