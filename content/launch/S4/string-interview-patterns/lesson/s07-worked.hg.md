Hal kiye udaharan 1 se 3 sections 2 se 4 me hain. Yahan wo **hal kiye udaharan 4** ke saath aamne-saamne hain, jo apna input padhta hai, taaki tum apni lines aazma sako.

| udaharan | sawaal | tool | jo jaal dikhata hai |
|---|---|---|---|
| 1: Lucknow ke boards | kaunse shabd stencils share karte hain? | map me sorted key aur count key | jod wali key "ad" aur "bc" ko 1 group deti hai |
| 2: Chennai ki canteen | 5 notes 1 string me bhejo | length prefix | comma se joda hua 6 tukdon me waapas aata hai |
| 3: Pune kirana SMS | stock ke badlaav padho | haath se parse, 2147483648 par ruko | `pos` check ke bina `stoi("12x")` 12 hai |
| 4: Bhopal ka board | shabd ulte, runs compress | read aur write pointers | 10 ya zyada ke count ko 2 digits chahiye |

**Hal kiya udaharan 4.** Bhopal ke bus stand par ek scrolling board hai. Input ki har line ek command, 1 space, phir text hai: `rev <text>` shabdon ka order in place ulta karta hai, aur `zip <text>` runs ko in place compress karta hai. Text me spaces ho sakte hain, shuru aur aakhir me bhi, isliye program poori lines padhta hai. Wo nateeja brackets me print karta hai, taaki tum dekh sako ki kisi bhi sire par space nahi bacha, phir pehle aur baad ki length.

5 sample lines wo cases dikhati hain jo maayne rakhte hain:

- `rev   bus  stop   near mandi ` me text se pehle 2 spaces, andar extra spaces aur aakhir me 1 hai. Ye `[mandi near stop bus]` banta hai, 25 characters se 19.
- `zip aaabccccccccccccd` me 12 ka run hai: `a3bc12d`, 17 se 7.
- `rev chai` 1 shabd hai: kuch nahi hilta.
- `zip abc` me 1 se lamba koi run nahi: text waisa hi rehta hai. Compressed text kabhi input se lamba nahi hota.
- `zip zzzzzzzzzz` 10 ka 1 run hai: `z10`. Count ke 2 digits hain, aur dono run ki use ki hui jagahon me fit hote hain.

Apna aazmao: `rev` ke baad sirf spaces wali line, ya 100 characters ka run.

> **Note:** C++ program `string` ko khud badalta hai aur `resize` bulata hai. Java program har line ko ek baar `char[]` me copy karta hai, kyunki Java `String` badal nahi sakti; methods nayi length `w` lauta dete hain.
