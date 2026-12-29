Trip ko raat dar raat plan karo aur aise save karo ki bijli jaane par zyada se zyada ek raat khoye.

Har raat ek paid model ki call hai. Ek baar bijli theek **us waqt** gayi jab plan save ho raha tha: file mein aadhi line thi, aur nau raatein dobara plan karni padi.

**`plan_nights(agent, disk)` likho.**

- `agent.next_night(nights)` ab tak plan hui raaton ki list leta hai. Wo agli raat ek dict mein lautata hai, ya `None` jab trip poori ho.
- `disk.read(name)` file ka text lautata hai, ya `None` agar aisi file nahi hai.
- `disk.write(name, text)` poori file naye sire se likhta hai. Is dauraan bijli jaaye to file mein `text` ka sirf pehla hissa hota hai, aur jo pehle tha wo chala jaata hai.
- `disk.rename(old, new)` file ko naya naam deta hai, aur jis file ka ye naam tha uski jagah le leta hai. Ye ya to poora hota hai ya bilkul nahi.

Niyam:

1. Bijli jaane par `PowerCut` raise hota hai; use catch mat karo. Baad mein `plan_nights` naye sire se call hota hai aur uske paas sirf disk hai. Bilkul shuru mein disk khaali hai.
2. **Har** raat ke baad save karo, theek ek `write` se.
3. Jo raat save ho gayi use dobara kabhi mat maango. Sirf wahi raat kho sakti hai jo bijli jaate waqt plan ho rahi thi ya likhi ja rahi thi.

**Raaton ki poori list return karo.**
