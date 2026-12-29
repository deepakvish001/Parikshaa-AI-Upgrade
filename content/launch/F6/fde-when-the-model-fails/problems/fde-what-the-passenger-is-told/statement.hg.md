Mrs Kaul do din Leh ke hotel mein intezaar karti rahi. Chat ne unhe kaha tha "I have sent your bag to the hotel". Log dikhata hai ki wo call time out hui thi, aur kisi ko pata nahi tha ki kaam hua ya nahi. Ab airline har reply ke neeche ek chhota note chahti hai. Usme **sirf wahi ho jo events saabit karte hain**.

**`honest_note(events, now)` likho.** `events` mein kram se wo sab hai jo app ne ek message ke liye kiya. Lines ki list return karo, spelling bilkul neeche jaisi.

**Pehle jawab ke baare mein.** Sirf **aakhri** event gina jaata hai jiska `"kind": "answer"` ho. Uska `"from"` tay karta hai:

- `"model"`: koi line nahi.
- `"saved"`: `This answer was saved AGE ago. It may have changed.` Umar hai `now` minus event ka `"saved_at"`, dono minutes mein.
- `"rules"`: `Our assistant is not working. This is a general answer.`
- Koi answer event nahi hai: `I could not answer your question.`

60 minute se kam ho to `AGE` minutes mein likho, warna poore ghanton mein, neeche round karke: `0 minutes`, `1 minute`, `59 minutes`, `1 hour`, `5 hours`.

**Phir har action ke liye ek line**, us kram mein jisme unke naam pehli baar aate hain. `"kind": "action"` wale event mein `"name"` aur `"result"` hota hai: `"ok"`, `"failed"` ya `"no_reply"`. App ne ek action kai baar try kiya ho sakta hai, isliye uski saari tries dekho:

- Kam se kam ek `"ok"` hai: `Done: NAME. Reference REF.` jisme uski pehli `"ok"` try ka `"ref"` ho. Agar us try mein `"ref"` nahi hai: `Done: NAME.`
- Koi `"ok"` nahi, par kam se kam ek `"no_reply"` hai: `Not sure: NAME. A person will check.`
- Sab `"failed"` hain: `Not done: NAME. Please call the bag desk.`
