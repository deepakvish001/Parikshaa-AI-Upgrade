**Chalte hue `Notifier` ko badhao taaki messages behtar waqt ka intezaar kar sakein**, aur intezaar ke pehle do rules likho, `QuietHours` aur `DailyDigest`. Tumhare editor ka code naye hisse ko chhodkar neeche ka sab kuch pehle se karta hai.

Jo aaj chalta hai aur waisa hi rehna chahiye:

- `Notifier(sender)` diye hue `Sender` se bhejta hai: `send(user, texts)` texts ki list ek call mein pahunchata hai.
- `follow(user, topic)` aur `unfollow(user, topic)` `false` dete hain jab kuch na badle.
- `publish(now, topic, text, urgent)` topic ke har follower ko text bhejta hai.

Jo naya hai (saare time din 0 ki shuruaat se poore minutes hain; ek din mein `1440`):

- `Rule` interface diya hua hai. `releaseAt(now)` wo pehla minute deta hai, `now` ya uske baad, jab message ja sakta hai.
- `QuietHours(from, to)`: din ke minute `from` se shuru hokar minute `to` se theek pehle tak, messages `to` tak rukte hain. `from > to` ho to quiet time aadhi raat ke paar jaata hai.
- `DailyDigest(at)`: messages din ke agle minute `at` tak rukte hain. Theek minute `at` par wo ja sakte hain.
- `addRule(user, rule)` user par rule jodta hai; ek user ke kai ho sakte hain.
- Message publish hote hi har follower ke liye uska release minute pakka ho jaata hai: `now` se shuru karo, aur har rule ka jawab agle rule ko do, judne ke kram mein. Baad mein jude rules use nahi chhoote. `urgent` message saare rules chhod deta hai.
- `tick(now)` jo release ho chuka wo sab bhejta hai: har user ke wo texts jinka release minute `now` tak hai, **ek hi call mein**, publish hone ke kram mein. Khaali call kisi ko nahi jaati. Users us kram mein aate hain jisme unka pehla `follow` ya `addRule` aaya.
- `publish` ke aakhir mein wahi kaam hota hai jo `tick(now)` karta hai.
- `waiting(user)` batata hai kitne texts abhi bheje nahi gaye. `unfollow` unhe nahi hatata.

Program ke paas apna ek rule hai, `EverySlot`.

Python mein methods ke naam `release_at` aur `add_rule` hain.
