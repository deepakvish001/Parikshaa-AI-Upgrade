Bag chat ka model zyadatar sawaalon ka jawab lagbhag 700 milliseconds mein deta hai, par das mein se ek mein 6 second lagte hain, aur koi nahi bata sakta ki kis mein. Usi waqt wahi sawaal dobara poochho to aksar jaldi reply aati hai. Isliye airline slow sawaal ki **doosri copy** chahti hai: jo pehle jawab de wo jeeta. Finance maanta hai, agar copies zyada na hon. Claims desk ki ek chinta hai: kuch calls claim kholti hain, aur ek bag ke do claims matlab gadbad.

**Class `Hedger` likho.** Program ek object banata hai, `Hedger(after, share)`, aur ek ke baad ek sawaal ke liye `ask(line, deadline, writes)` call karta hai. Text return karo, ya `None` agar jawab nahi hai. Saare times sawaal shuru hone se milliseconds mein hain:

- `line.now()`: time.
- `line.start()`: sawaal ki ek copy bhejta hai aur uska number deta hai, 1 ya 2.
- `line.wait(until)`: kisi chalti copy ki agli reply ka intezaar karta hai. Ye `{"copy": number, "ok": ..., "text": ...}` deta hai, ya `None` agar `until` tak, use milakar, koi reply nahi aayi. Jis copy ki reply aa gayi wo khatam hai.
- `line.cancel(copy)`: chalti copy ko rokta hai.

Rules:

1. Pehli copy turant shuru karo. Do se zyada copies kabhi nahi hoti.
2. Doosri copy time `after` par shuru hoti hai, agar tab tak koi reply nahi aayi. Agar pehli copy usse pehle **fail** ho jaaye, to doosri turant shuru hoti hai. Par wo tabhi shuru hoti hai jab wo allowed ho (rule 3) aur time `deadline` se pehle ka ho.
3. Doosri copy tabhi allowed hai jab `writes` `False` ho, **aur** budget ijaazat de: `100 * (second copies so far + 1)` zyada se zyada `share * (questions so far)` ho. Object ki shuruaat se gino, aur ye sawaal bhi ginta hai. `share` 10 ho to pehli doosri copy sawaal 10 par aa sakti hai.
4. Pehli reply jisme `ok` true ho, jeetti hai. Doosri copy abhi chal rahi ho to use cancel karo, aur text turant return karo.
5. Fail hui reply tab tak kuch tay nahi karti jab tak doosri copy chal rahi hai. Jab koi copy nahi chal rahi aur koi shuru nahi ho sakti, `None` return karo.
6. Theek `deadline` par aayi reply bhi ginti hai. Tab tak kuch na aaye to har chalti copy cancel karo, chhota number pehle, aur `None` return karo.
