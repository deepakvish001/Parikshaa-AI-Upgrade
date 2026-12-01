Hal kiye udaharan 1 se 3 template, mid aur loops, aur library wale sections me hain. Yahan wo **hal kiye udaharan 4** ke saath ek jagah hain, jo apna input padhta hai, taaki tum apna data try kar sako.

| udaharan | sawaal | kya dikhata hai |
|---|---|---|
| 1: Nagpur junction | train aur ticket numbers dhoondho, probes gino | template, aur 1000000 values ke liye zyada se zyada 20 probes |
| 2: 3 traps | 2 bade numbers ka beech; 2 toote loops | overflow, kabhi na rukne wala loop, aakhri cell chhodne wala loop |
| 3: Kota mock test | duplicates par bounds, ginti aur `Arrays.binarySearch` | iterators − `begin()`, −(insertion point) − 1, apna `lowerBound` |
| 4: courier PIN directory | PIN se town dhoondho | records par template, 1 field par compare |

**Hal kiya udaharan 4.** Ek courier app n records `PIN town` rakhta hai, PIN se sorted, aur q lookups ka jawab deta hai. Har PIN ke liye wo town print karta hai, ya `unknown`. Ant me wo probes ki kul ginti print karta hai, aur ye ki baayen se scan kitne records padhta.

Input me n, phir PIN aur town wali n lines, phir q, phir q PINs, har line me 1. Sample me 14 records hain, 110001 New-Delhi se 800001 Patna tak, aur 6 lookups. Search **sirf PIN** compare karta hai. C++ me har record ek `pair<int, string>` hai aur template `rec[mid].first` padhta hai. Java me PINs aur towns 2 parallel arrays hain, `pin[]` aur `town[]`, aur template `pin[]` par chalta hai aur phir `town[at]` padhta hai. Ye aam pattern hai: key par search karo, phir index se record ke baaki hisse tak pahuncho.

PIN 452001 lo. Pehla beech index 6 hai, 400001 Mumbai, jo chhota hai, to search daayen jaata hai. Index 10 600001 Chennai hai, bada, to baayen. Index 8 500001 Hyderabad hai, phir bada. Index 7 452001 Indore hai: mil gaya, 4 probes ke baad. Scan 8 records padhta.

6 lookups kul 23 probes lete hain, scan ke 55 reads ke muqaable. 14 records par fayda chhota hai. 10^5 records aur 10^5 lookups par ye lagbhag 1.7 · 10^6 probes aur 10^10 tak reads ka farak hai.

Apna input try karo: sabse chhota PIN, sirf 1 record, ya har record ke liye lookup. Ek **unsorted** list bhi try karo aur dekho ki search wahan maujood PIN ke liye bhi `unknown` batata hai.
