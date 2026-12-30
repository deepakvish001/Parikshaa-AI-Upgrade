**Ek class `Stock` likho jo `k` buckets se `total` lamps beche, khatam hone wale holds ke saath, taaki koi lamp kabhi do baar na bike.**

Bucket ek database row hai jisme uske free lamps ki apni ginti hai. Ek row ek second me thode hi lamps de sakti hai, isliye stock baanta gaya hai.

Program ek `Stock(total, k, keep, pace)` banata hai. Lamps buckets 0 se `k - 1` me barabar baante jaate hain; kuch bach jaayein to sabse chhote number wale buckets ko ek-ek aur milta hai. `now` poore seconds me samay hai; wo kabhi peeche nahi jaata. Buyer ek poora number hai, aur uska apna bucket `buyer % k` hai. Ek buyer ek hi lamp khareed sakta hai, par hold khatam hone ke baad phir maang sakta hai.

**`hold(now, buyer)`** in cases ko upar se dekhta hai aur jo pehla sahi ho wo lautata hai:

1. `"again"`: buyer ke paas abhi hold hai, ya wo paise de chuka hai.
2. `"sold out"`: saare `total` lamps ke paise aa chuke hain.
3. `"wait"`: kisi bucket me free lamp nahi hai.
4. `"busy"`: buyer ka apna bucket is second me `pace` lamps de chuka hai. Doosre bucket me gaye lamps isme nahi gine jaate, aur wapas aaye lamps is ginti ko kam nahi karte.
5. `"held"`: buyer ka apna bucket ek lamp deta hai. Wo khaali ho to pehle sabse zyada free lamps wala bucket lo (kai barabar hon to sabse chhota number) aur uske aadhe free lamps, upar round karke, buyer ke bucket me le aao. Wo wahin rehte hain.

Second `t` par bana hold `t + keep` par khatam hota hai. Us second ki kisi bhi call ka jawab dene se pehle hold hat chuka hota hai, aur uska lamp buyer ke apne bucket me phir free hota hai.

**`pay(now, buyer)`** `"paid"` lautata hai agar buyer ke paas hold hai: lamp hamesha ke liye bik gaya. Buyer pehle paise de chuka ho to `"again"`, aur warna `"no hold"`.

**`cancel(now, buyer)`** `"freed"` lautata hai agar buyer ke paas hold hai: wo khatam hota hai, aur lamp turant buyer ke apne bucket me phir free hai. Warna `"no hold"`, paise dene ke baad bhi.

**`free(now)`** har bucket ke free lamps ki list lautata hai, bucket 0 se `k - 1` tak.

**Java, C++ aur JavaScript me.**

- `free` Java me `int[]`, C++ me `vector<int>` aur JavaScript me numbers ka array lautata hai.
