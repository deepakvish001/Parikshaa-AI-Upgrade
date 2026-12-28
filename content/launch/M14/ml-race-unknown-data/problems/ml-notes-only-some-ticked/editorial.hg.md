## Samasya

**Bina tick wale dher mein se khoyi cheezon wali parchiyan dhoondo, jab sirf kuch sahi parchiyon par tick hai aur galat parchi par koi nishaan nahi.**

```text
Input                                                                                 Output
1                                                                                     1 0 0 1 0 0 0 1
8013 0 10 8 24
sidahe nepe nepe nepe neda nepe sidahe jogu neda nepe neda hisu nepe nepe
dode dode nepe nepe nepe tubo nepe nepe ruki dode beru
baku dode ruki tubo nepe nepe nepe beru nepe sige nepe sige
nepe baku sige baku sidahe beru nepe beru nepe
jogu nepe jogu tubo neda ruki
beru nepe nepe beru nepe beru megu beru
jogu nepe neda neda ruki nepe sidahe neda sige neda jogu
jogu neda neda nepe baku nepe jogu megu neda nepe jogu
neda jogu jogu nepe jogu nepe tubo tubo sidahe nepe neda jogu jogu baku
sige jogu nepe nepe nepe jogu nepe jogu nepe neda nepe
nepe ruki dode dode bimu hisu nepe sige nepe beru
sidahe hiberu ruki neda hiberu ruki neda biga neda hiberu hiberu
ketu sidahe sige hiberu hiberu ruki ketu hiberu hiberu hiberu ketu ketu ruki hiberu
tubo jogu jogu tubo neda jogu neda jogu sige sidahe baku ruki
hiberu biga neda ruki neda biga hiberu hiberu neda neda
kali hiberu kali kali ketu kali
sige biga sige neda hiberu tubo hiberu
beru dode nepe dode dode dode beru
```

Parchi 1, 4 aur 8 tick wali parchiyon ke shabd use karti hain. Baaki paanch mein aise shabd hain jo kisi tick wali parchi mein nahi.

## Samasya samjho

- Tick pakki baat hai, par tick ka na hona lagbhag kuch nahi batata.
- Dher mein kaam ki parchiyon ka hissa pata nahi hai, use nikaalna padta hai.
- Banaye hue shabdon ka koi matlab nahi, isliye sirf ginti kaam aati hai.

> **Note:** Maano 60 parchiyon par tick hai aur 200 kaam ki parchiyon par nahi. "Tick hai ya nahi" ka bilkul sahi model bhi kaam ki parchi ko 60 / 260, yaani kareeb 0.23 ka chance dega. Line aadhe par ho to koi nahi milega.

## Hal tak pahuncho

### Example 1: ek kaam ka shabd

10 tick wali parchiyon mein shabd `bako` 8 baar aata hai. 40 baaki mein 16 baar. Agar kaam ki parchi ise 0.8 baar likhti hai aur baaki kabhi nahi, to 40 mein se kareeb 16 / 0.8 = 20 kaam ki hain, jabki tick ek par bhi nahi.

**Kyun ye example?** Isse dikhta hai ki tick wali parchiyan batati hain ki kaam wale kaise likhte hain, aur phir dher apna hissa khud bata deta hai.

### Brute force

Shabdon ki ginti dictionaries mein rakho aur har round mein har shabd par loop chalao. Nateeja wahi hai, bas dheema chalta hai.

### Optimal

Dono tarah ko apne apne word shares do. Shuru mein dher ki saari parchiyon ko bekaar maano. Phir 40 baar dohrao: dono tarah ke shabd gino, har parchi apne chance ke hisaab se banti hui; dono shares ka log ratio shabd ka weight hai; parchi ke weights jodo aur abhi ke hisse ka log odds jodo. Kaam ki parchiyan dheere dheere galat ginti se nikal jaati hain, isliye bekaar tarah ki tasveer saaf ho jaati hai.

## Code likho

Input padho, `find_wanted` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds * (m + n) * words) hai aur extra space O((m + n) * words) hai.

Aam galti: Tick aur bina tick par train karke line aadhe par rakhna. Dono dher ka weight barabar karne se madad milti hai, par chhupi kaam ki parchiyan phir bhi ginti bigaadti hain.

**Label ka na hona, negative label nahi hai.**
