## Samasya

**Har line ko dobara aise likho ki usme koi secret value padhi na ja sake.**

```text
Input
1
{"settings": {"db_host": "10.6.0.4", "db_password": "mango-tree", "title": "Karaikudi"}, "lines": ["db_host=10.6.0.4", "db_password=mango-tree", "title=Karaikudi", "no answer from ward:mango-tree@10.6.0.4"]}

Output
["db_host=10.6.0.4", "db_password=***", "title=Karaikudi", "no answer from ward:***@10.6.0.4"]
```

`mango-tree` settings wali line se bhi gayab hota hai aur error line se bhi. Host aur title secret nahi hain, wo rehte hain.

## Samasya samjho

- Kya secret hai ye naam tay karta hai, aur sirf uska ant.
- Secret ke do roop hain, kyunki web address mein har letter nahi aa sakta.
- Ek silsile se ek hi `***` banta hai, isliye photo length nahi batati.

> **Note:** Ye aakhri jaal hai. Behtar aadat ye hai ki secrets print hi na hon.

## Hal tak pahuncho

### Example 1: ek pharmacy ke do passwords

Secrets `rain` aur `inbox` hain, aur kisi ne `use rainbox now` type kiya. `rain` beech wale shabd ke letters 1 se 4 leta hai, `inbox` letters 3 se 7. Dono milkar poora shabd hain: `use *** now`. Pehle `rain` ka `replace` karte to `box` reh jaata.

**Kyun ye example?** Do jagahein do letters share karti hain, aur replace ka koi bhi order ise sahi nahi karta.

### Brute force

Har position par har roop milao, tukde jodo aur jo chhoote hain unhe mila do. Result wahi hai; bas comparison bahut zyada hote hain.

### Optimal

Jo secrets khaali nahi hain unke roop jodo. Har line mein `find` se mark lagao, ek ek letter aage badhkar, taaki overlap bhi mile. Phir line ek baar likho, har marked silsile ke shuru mein ek mask.

## Code likho

Input padho, `hide_secrets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c * s) per start in ordinary lines, c the letters and s the forms hai aur extra space O(c) hai.

Aam galti: Ek ke baad ek secret replace karna. `mango` hatne ke baad `mango-tree` milta hi nahi, aur `-tree` screen par reh jaata hai.

**Dhoondho aayi hui line mein, badlo aakhir mein.**
