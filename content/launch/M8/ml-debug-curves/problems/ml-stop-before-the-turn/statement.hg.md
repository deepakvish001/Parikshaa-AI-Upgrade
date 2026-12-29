Us tool mein **bug dhoondho** jo do loss logs padhkar batata hai ki training run kahan rukna chahiye tha.

`train` aur `val` 1-D arrays hain, har epoch ka ek loss, 1 se gine hue.

**`when_to_stop(train, val, patience, gain)` ko aise kaam karna chahiye.**

- Epoch 1 pehla **kept** epoch hai.
- Epochs order mein padho. Epoch **better** hai jab uska validation loss kept epoch ke loss se `gain` se **zyada** neeche ho:

$$\text{val}_e < \text{val}_{\text{kept}} - \text{gain}$$

- Better epoch kept epoch ban jaata hai. Baaki koi epoch kuch nahi badalta, chahe uska loss thoda kam ho.
- Run us pehle epoch par rukta hai jahan lagaatar aakhri `patience` epochs, ye samet, koi better nahi tha. Aisa kabhi na ho to aakhri epoch par rukta hai.

Kept epoch, stop epoch, aur gap $\text{val}_{\text{kept}} - \text{train}_{\text{kept}}$ return karo. Inputs ko mat badalna.

**Log kya dekhte hain.** Smooth curves par jawab sahi hai. Hilte hue logs par run aksar mod ke bahut aage tak jaata hai, aur kept epoch saaf kharab hota hai: pehle ke ek epoch ka validation loss kaafi kam hai. Dheere girne wale logs mein ulta hota hai: tool jaldi haar maan leta hai.

**Dhoondho kya galat hai aur `when_to_stop` theek karo.**
