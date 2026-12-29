## Samasya

**Har push ki hui file ke liye tay karo ki wo server wale version ke baad bani hai ya uske bagal me, aur kisi ka kaam mat khoo.**

```text
Input             Output
8                 L1 saved map 1 gave 2
edit L1 map a,b   L1 has map:1:a,b
sync L1           L2 has map:1:a,b
sync L2           L1 saved map 2 gave 1
edit L1 map a,c   L1 has map:2:a,c
edit L2 map d,b   L2 copy map~L2~1 3 gave 1
sync L1           L2 has map:2:a,c map~L2~1:3:d,b
sync L2           L1 has map:2:a,c map~L2~1:3:d,b
sync L1
```

`L1` aur `L2` dono version 1 se shuru karte hain. `L1` ka push version 2 banata hai, isliye `L2` ka push, jo ab bhi 1 par tika hai, bagal se aata hai. Wo `map~L2~1` ban jaata hai, aur ant me dono laptops par do files hain.

## Samasya samjho

- Conflict ki poori jaanch `base` hai. Ghadi se kuch nahi poocha jaata, kyunki laptops ki ghadi galat hoti hai.
- Folder ka ek hi counter hai, isliye laptop sirf ek number dekar apni nayi khabar maang leta hai.
- Delete bhi baaki jaisa badlaav hai: use version milta hai aur wo table me rehta hai.

> **Note:** Kuch bhi tay karne se pehle blocks maange jaate hain. Isliye store hui file kabhi aise block ki taraf nahi dekhti jo server ke paas na ho.

## Hal tak pahuncho

### Example 1: ek khoya hua jawab

`L1` ke paas version 4 hai aur wo use `x` bana deta hai. Push 5 ban kar store hota hai, par line kat jaati hai. `L1` bina naye edit ke phir sync karta hai: content pehle se `x` hai, isliye jawab `same` hai, 5 ke saath. Agar wo aage `y` tak edit kar chuka hota, to push base 4 kehta jabki file 5 par hai. Version 5 khud `L1` ne store kiya tha, isliye `y` uske baad aata hai aur 6 banta hai.

**Kyun ye example?** Kharab line par jawab roz khote hain. Jo server ise conflict maan le, wo folder ko aisi copies se bhar deta hai jo kisi ko nahi chahiye.

### Brute force

Saare badlaavon ki diary rakho aur har file ke liye use ulta padho. Ye sahi hai, par 900 badlaavon ke baad har jawab me 900 lines tak padhni pad sakti hain.

### Optimal

Har naam ki ek row rakho: version, laptop, blocks. Badlaav store karne ka ek hi method ho, taaki koi badlaav counter ya laptop ka naam bhool na sake. Phir niyam diye hue kram me `if` ki lines ki tarah likho. Copy ka naam uske content se dhoondha jaata hai, isliye dohraya hua push apni pehle wali copy se hi mil jaata hai.

## Code likho

Ek `Folder` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(blocks) per push, O(files) per question for changes hai aur extra space O(files + blocks) hai.

Aam galti: Deleted file ki row hata dena. Jis laptop ke paas wo file hai use kuch pata nahi chalta, wo file rakhe rehta hai, aur wahan ka agla edit use sabke paas wapas le aata hai.

**Jo server nahi jaan sakta ki kaun sa edit sahi hai, use conflict pehchan kar dono rakhne chahiye.**
