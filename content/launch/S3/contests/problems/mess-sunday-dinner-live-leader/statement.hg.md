**Har message ke baad lead wali dish batao.** Agar kisi dish ka koi vote nahi, to jawab `0` hai.

`n` students aur `d` dishes hain, dono ke number `1` se shuru hote hain. Shuru me kisi ne vote nahi diya. Phir `q` messages ek-ek karke aate hain. Message `i` kehta hai ki student `who[i]` ab `dish[i]` chahta hai:

- Ek student ka zyada se zyada **ek** vote hota hai. Nayi dish purani ki jagah leti hai: pehle purana vote hatta hai, phir naya vote judta hai.
- `dish[i] = 0` matlab vote wapas liya.
- Jo message wahi maange jo student ke paas pehle se hai, wo kuch nahi badalta.

**Lead** wali dish ke sabse zyada votes hote hain. Agar kai dishes ke utne votes hain, to lead us dish ko milti hai jiske paas **ye vote count sabse lambe time se hai**, uske count ke aakhri badlaav se gin kar.

Function `voteLeaders(n, d, who, dish)` likho (Python aur C me: `vote_leaders`) jo `q` jawab lautaye.
