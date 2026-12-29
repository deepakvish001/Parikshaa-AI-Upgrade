## Samasya

**Aise scans rakho jinhe kai groups apni-apni jagah se padhein, aur crash ke baad group ko peeche jaane do.**

```text
Input            Output
11               1 0
2                0 0
join track old   1 1
add a s1         s1 s3
add b s2         -
add a s3         1 2
join bill new    s4
read track 1 5   s4
read bill 1 5
add a s4
read bill 1 5
read track 1 5
```

`track` ne `s1` aur `s3` padhe, phir bhi log se kuch nahi nikla. `bill` ne baad me `new` se join kiya, isliye partition 1 me uski jagah shuru se 2 thi, aur `s4` uska pehla scan hai.

## Samasya samjho

- Partition ek list hai jo sirf badhti hai. Offset bas us list ka index hai.
- Group sirf kuch numbers hai: wo kahan padh raha hai, aur kitna pakka poora ho chuka hai.
- Kram sirf ek partition ke andar bana rehta hai. Isiliye ek key ke saare scans ek hi partition me jaate hain.

> **Note:** Read position group ke program ki memory me rehti hai. Saved position wo hai jo program ke marne ke baad bachti hai.

## Hal tak pahuncho

### Example 1: ek group jo jaldi crash hota hai

Ek partition me 3 scans hain jab `sms` `new` se join karta hai: read 3, saved 3. Do scan aur aate hain, aur `sms` ek padhta hai: read 4, saved 3. Wo crash hota hai: read phir 3, aur lag 5 - 3 = 2.

**Kyun ye example?** Agar `join` ne kuch saved na kiya hota, to restart ko nayi jagah chunni padti. Us pal ka ant 5 hai, aur 2 scans kho jaate.

### Brute force

Ek seedhi list aur poore ho chuke scans ke sets se bhi wahi jawab aate hain. Par har call saare scans par chalti hai, aur har group apna padha hua har scan yaad rakhta hai.

### Optimal

Har partition ki ek list rakho aur har group ke liye offsets ki do lists. `read` read position se partition ka tukda leta hai aur position ko utna badhata hai jitne scans mile, `limit` jitna nahi. `commit` aur `restart` offsets ki ek list ko doosri par copy karte hain. List ko sach me copy karo: ek hi list ke do naam hue to padhna galti se save bhi kar dega.

## Code likho

Ek `Log` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) to append, O(limit) to read, O(parts) for the rest hai aur extra space O(scans + groups · parts) hai.

Aam galti: Padhte samay hi position save kar dena. Jab tak kuch nahi tootta, sab theek dikhta hai, par crash ke baad jo scans kaam me the wo chhoot jaate hain, aur kisi ko pata nahi chalta.

**Log messages rakhta hai, group sirf unme apni jagah rakhta hai.**
