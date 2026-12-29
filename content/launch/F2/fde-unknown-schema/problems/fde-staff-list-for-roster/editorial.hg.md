## Samasya

**Depot ke har section ke liye gino ki staff ki kitni rows live, deleted aur test hain.**

## Samasya samjho

Purane program row ko shayad hi kabhi hatate hain. Woh ek flag likh dete hain, aur har screen flag wali rows chhupa deti hai. Tum seedha table padh rahe ho, isliye tumse kuch nahi chhupa.

- Flag mein "deleted" ki 3 spelling hain aur "deleted nahi" ki 4, jinme NULL bhi hai.
- Test row test hi rehti hai, chahe kisi ne us par Delete dabaya ho.

> **Note:** Live rows ke liye `del_flg <> 'Y'` mat likho. NULL flag par jawab NULL hai, true nahi, aur woh log roster se gir jaate hain.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein `WKS` ki 3 rows hain aur koi live nahi. Pehle `WHERE` se filter karein to section hi gayab ho jaata hai; manager ko uska 0 dikhna chahiye.

Har row ko uski kism ka naam do. `CASE` pehli true condition par ruk jaata hai, isliye uska order hi hamara niyam hai: test, phir deleted, phir baaki. Baaki matlab `ELSE`, aur NULL flag khud wahin pahunch jaata hai.

Phir section se group karo aur har kism gino.

> **Note:** `LIKE 'TEST%'` `Testina` ko bhi le leta hai. `'TEST %'` ka space use bachata hai, aur akele `TEST` naam ke liye alag check chahiye.

## Code likho

Pehla tab kismon ko naam deta hai. Doosra 0 aur 1 ka nishaan lagata hai aur baaki kismein ghata kar live rows nikalta hai.

[[code-tabs]]

## Jaancho aur seekho

NULL flag, delete ki hui test row, `Testina`, aur aisa section try karo jahan se sab ja chuke hain. Hamesha dekho ki 3 counts ka jod saari rows ke barabar hai.

**Time complexity:** `n` rows mein se har ek ek baar padhi jaati hai, aur grouping unhe sort karti hai: `O(n log n)`.

**"Deleted" ka matlab list karo; baaki sab live maano, aur customer ko dono numbers dikhao.**
