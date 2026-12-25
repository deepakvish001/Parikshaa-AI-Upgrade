## Samasya

**Har drive ka aakhri pass aur rukne ki ginti batao, jabki checkpoints badalte rehte hain.**

```text
Input       Output
4 6 4       4 3
1 3 5       5 1
4 5 1       4 2
6 6 2
1 2 4
2 1 4 2
1 2 6 6 3
2 1 4 2
2 3 4 6
```

Pehli gaadi 2, 5, 1, 4 jaati hai, teen baar rukkar. Checkpoint 2 badalne ke baad pass 5 ko aage koi nahi chhedta.

## Samasya samjho

- Checkpoint us pass ko dekhta hai jo gaadi ke paas abhi hai, pehle wale ko nahi.
- Wahi number wapas mile tab bhi wo rukna hai.
- Badlaav baad ki saari drives par laagu hota hai.

> **Note:** `k` chhota hai. Yahi ishaara hai: har aane wale pass ka jawab yaad rakhna mumkin hai.

## Hal tak pahuncho

### Example 1: do checkpoints ka ek block

Maano checkpoint A, 1..2 ko 3 karta hai, aur agla B, 3..3 ko 1 karta hai, k = 3. Akele B ki table: 1 wahi 1, 2 wahi 2, 3 ban jaata hai 1, ek stop ke saath. Ab A ko aage lagao: pass 1 aur 2 dono 3 ki entry lete hain, ek stop aur. To 1 aur 2 ka ant 1 hai, do stops; 3 ka ant 1 hai, ek stop.

**Kyun ye example?** Isse dikhta hai ki aage ka naya checkpoint ek entry ko poore run par copy karta hai.

### Brute force

Har drive ko chalkar dekho. 30000 drives aur 40000 checkpoints, yaani 1.2 billion steps.

### Optimal

Sadak ko karib 130 checkpoints ke blocks me kaato. Har block ki table rakho: har aane wale pass ke liye jaane wala pass aur stops. Table block ke aakhri checkpoint se pehle ki taraf banao; har checkpoint run `a..b` me `c` ki entry plus ek stop bhar deta hai. Drive dono khule sire chalti hai aur poore blocks kood jaati hai. Badlaav ek table ko purana kar deta hai, aur use hum tabhi dobara banate hain jab kisi drive ko chahiye.

## Code likho

Input padho, `passTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:city-passes-swapped-at-checkpo-run]]

Time complexity O(q · (n / B + B + B · k)), where the k part is a fast fill hai aur extra space O(n + (n / B) · k) hai.

Aam galti: fill ke beech me `c` ki entry padhna. Agar `c` run ke andar hai, to wo badal chuki hai. Use pehle ek baar padh lo.

**States kam aur cells zyada: har block ko har state ka jawab yaad rakhne do.**
