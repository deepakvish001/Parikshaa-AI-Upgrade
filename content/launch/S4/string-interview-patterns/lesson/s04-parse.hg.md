Input aksar text ke roop me aata hai jise tokens me kaatna aur numbers me badalna padta hai: "rice=25;dal=-3", shabdon aur numbers ki mili-juli line, "1.10.2" jaisa version. 2 kaam har baar dohraaye jaate hain.

**Kaam 1: text ko tokens me kaato.** Ek index ke saath chalo. Separators chhodo, phir characters tab tak lo jab tak wo token ka hissa hain. Jab format me line ke andar spaces hon, poori line padho (C++ me `getline`, Java me `readLine()`), kyunki `cin >>` aur tokenizer pehle space par ruk jaate hain.

**Kaam 2: digits ko number me badlo.** v = 0 se shuru karo. Har digit d ke liye v = v * 10 + d karo. Digits se pehle 1 sign ho sakta hai, `+` ya `-`. Unke baad kuch aur nahi hona chahiye, warna token number nahi hai.

Khatra **overflow** hai. 32-bit `int` -2147483648 se 2147483647 tak rakhta hai. "2147483648" 1 zyada bada hai, aur v * 10 + d bina kisi error ke negative number me wrap ho jaata hai. 2 safe tareeke hain:

- **Guna karne se pehle jaancho.** `int` ke saath tab ruko jab `v > (2147483647 - d) / 10`, kyunki tab v * 10 + d limit paar kar deta. Isme bade type ki zaroorat nahi.
- **64-bit value lo aur jaldi ruko.** v ko `long long` ya `long` me rakho, aur jaise hi v 2147483648 se aage jaaye, ruk jao. v kabhi lagbhag 2·10^10 se aage nahi badhta, to 30 digit ka token bhi 64-bit value ko overflow nahi kar sakta.

Phir sign theek karo. -2147483648 fit hota hai par +2147483648 nahi, kyunki range symmetric nahi hai. Saaf tareeka ye hai ki pehle size banao, 2147483648 tak allow karo, aur minus sign na hone par theek 2147483648 ko mana karo.

**Library kya karti hai.** C++ me `stoi` overflow par `out_of_range` aur ek bhi digit na hone par `invalid_argument` throw karta hai. Par `stoi("12x")` bina kisi error ke 12 deta hai: wo pehle galat character par ruk jaata hai. Ek `pos` do aur jaancho ki wo end tak pahuncha. Java me `Integer.parseInt` overflow, "12x" aur khaali string ke liye `NumberFormatException` throw karta hai. Dono shuru ka `+` maan lete hain.

**Hal kiya udaharan 3.** Pune ki ek kirana dukaan ko stock ke badlaav SMS se milte hain: `rice=25;dal=-3;oil=+12;salt=2147483648;sugar=12x;tea=;ghee=-2147483648;atta=99999999999`. Program text ko `;` aur `=` par kaatta hai, har value haath se parse karta hai, aur value ya mana karne ki wajah print karta hai. Uske bagal me library ka nateeja unhi 4 galat values ke liye "exception" dikhata hai. Achhi values ka jod -2147483614 hai, isliye jod 64 bits me rakha jaata hai.
