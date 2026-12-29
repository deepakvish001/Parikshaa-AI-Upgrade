Tumhe `t` amounts milte hain. **Har ek ko international style me print karo**: **right se ginte hue** har **3 digits** ke group se pehle comma. To `1234567` `1,234,567` likha jaata hai, aur `1000` `1,000`.

**Negative** amount me minus sign aage rehta hai aur commas sirf digits ke beech aate hain: `-1000` `-1,000` hai, kabhi `-,1000` ya `-,1,000` nahi. 1 se 3 digit wale numbers aur `0` me koi comma nahi.

Function `withCommas(x)` likho. Ise ek integer milta hai aur ye commas wala text lautata hai. Iske aas-paas ka program numbers padhta hai aur tumhara function jo lautaye wo print karta hai.

Amounts `10^18` tak jaate hain, isliye unhe 64-bit integers ki tarah padho (C++ me `long long`, Java me `long`). Apne function ke andar pehle number ko string banao (`to_string`, `String.valueOf`, `str`) aur uske digits ke saath kaam karo.

Ye Indian style (`12,34,567`) nahi hai, jisme pehle group ke baad wale groups 2 digits ke hote hain. Yahan har group 3 ka hai.
