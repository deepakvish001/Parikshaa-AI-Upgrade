Pahaadi sheher ka ek tour operator apna planner office ke ek hi computer par chalata hai, aur bijli har dopahar jaati hai. Lambi trip raat dar raat plan hoti hai, aur har raat ek paid model ki call hai. Ek baar bijli theek **us waqt** gayi jab plan save ho raha tha. File mein aadhi line thi, aur nau raatein dobara plan karni padi.

**`plan_nights(agent, disk)` likho** aur raaton ki poori list return karo.

- `agent.next_night(nights)` ab tak plan hui raaton ki list leta hai aur agli raat ek dict mein lautata hai, ya `None` jab trip poori ho.
- `disk.read(name)` file ka text lautata hai, ya `None` agar aisi file nahi hai.
- `disk.write(name, text)` poori file naye sire se likhta hai. Is dauraan bijli jaaye to file mein `text` ka sirf pehla hissa hota hai; jo pehle tha wo chala jaata hai.
- `disk.rename(old, new)` file ko naya naam deta hai; jis file ka ye naam tha wo badal jaati hai. Ye ya to poora hota hai ya bilkul nahi.

Bijli jaane par tumhara function beech mein hi chhoot jaata hai (`PowerCut` raise hota hai; use catch mat karo). Baad mein office program phir shuru karta hai, aur `plan_nights` naye sire se call hota hai. Uske paas sirf disk hai; bilkul shuru mein disk khaali hai.

**Har** raat ke baad save karo, theek ek `write` se. Jo raat save ho gayi use dobara kabhi mat maango. Sirf wahi raat kho sakti hai jo bijli jaate waqt plan ho rahi thi ya likhi ja rahi thi.
