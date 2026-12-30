## Samasya

**3 numbers ek baar tay karo, taaki wahi rule shaant din, bheed aur zone ke band hone se bach jaaye, aur zyadatar dinon me phir bhi sasta rahe.**

```text
Input
2
{"days": {"normal": [200, 220, 300, 420, 500, 420, 300, 220], "festival": [300, 400, 600, 800, 900, 700, 500, 300], "outage": [200, 220, 300, 400, 480, 400, 300, 220]}, "per_server": 100, "zones": 3, "cut_at": 4, "lost_limit": {"normal": 0, "festival": 100, "outage": 50}, "quota": 20, "price": 10, "budget": 480}
{"days": {"normal": [200, 220, 300, 420, 500, 420, 300, 220], "festival": [300, 400, 600, 800, 900, 700, 500, 300], "outage": [200, 220, 300, 400, 480, 400, 300, 220]}, "per_server": 100, "zones": 3, "cut_at": 4, "lost_limit": {"normal": 0, "festival": 100, "outage": 50}, "quota": 14, "price": 10, "budget": 480}

Output
{"target": 56, "least": 2, "hold": 0}
normal:ok festival:ok outage:ok quota:ok cost:ok
null
no design
```

56 ka target cut aur festival dono ke liye kaafi servers chalta rakhta hai; phir 14 ka quota isi target ko mana kar deta hai.

## Samasya samjho

- `target` aisi khaali jagah rakhta hai jo load ke saath badhti hai. Wo chadhai aur festival me kaam aati hai.
- `least` aisi jagah rakhta hai jo kuch hone se pehle hi maujood hai. Wo din ki shuruaat aur achanak cut me kaam aati hai.
- `hold` thodi der pehle wali jagah bachaye rakhta hai. Wo tab kaam aati hai jab calls leheron me aati hain.

> **Note:** Teeno normal din par servers kharch karte hain, aur bill usi din ka hai. Isliye sawaal ye hai ki teeno ka kaunsa mel suraksha sabse saste me deta hai.

## Hal tak pahuncho

### Example 1: khoye zone ke liye jagah

Maan lo har slot me 400 calls aati hain, ek server 100 leta hai aur 3 zones hain. `target` 100 ho to fleet 4 hai, sabse bhare zone me 2 hain, aur cut wale slot me 200 calls kho jaati hain. `target` 66 ho to fleet 7 hai. Cut 3 le jaata hai, aur bache 4 bas kaafi hain.

**Kyun ye example?** Rule ko kisi jhatke ka jawab dene me ek slot lagta hai. Cut ke samay jo pehle se nahi chal raha wo us slot me madad nahi kar sakta.

### Brute force

163,800 rules me se har ek ke liye teeno din chalao. 36 slots ho to ek case ke lagbhag 1 crore 80 lakh steps hain.

### Optimal

`target` aur `hold` ke jode lo; wo 819 hain. Har jode ke liye wo fleet likho jo rule khud maangta hai. Bada `least` kabhi zyada calls nahi khota aur kabhi kam servers nahi leta, isliye teeno din nibhane wala sabse chhota hi is jode ke liye sabse achha hai. Range ko aadha karte hue 8 steps me use dhoondo. Phir quota dekho, normal din ka jod lagao, aur sabse sasta rule rakho.

## Code likho

Input padho, `rule` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(targets · holds · slots · log least) hai aur extra space O(slots) hai.

Aam galti: Har din ke liye ek number set karna: outage ke liye `least`, festival ke liye `target`, leheron ke liye `hold`. Akela har ek sahi lagta hai, par saath me wo ek hi jagah ka paisa teen baar dete hain.

**Scaling rule ko un dinon par parkho jinse darr lagta hai, aur uska kharch un dinon par gino jo roz aate hain.**
