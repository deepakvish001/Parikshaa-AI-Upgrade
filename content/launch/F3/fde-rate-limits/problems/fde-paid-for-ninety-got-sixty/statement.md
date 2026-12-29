A district's helpline sends texts through our gateway. "We pay for 90 texts a minute," writes the officer, "but on election day only 60 a minute go out. Last week your colleague tested it: he asked once a minute, and the numbers were right." The helpline's script asks the gateway **every second**.

The contract describes the gateway like this:

- Each customer has a bucket for at most `size` tokens. At second `0` it is full.
- Tokens come in **evenly**: `per_minute` tokens in every 60 seconds. With 90 a minute that is one and a half tokens every second, and the half counts too.
- What comes in while the bucket is full is lost, also a part of a token.
- `take(now, n)` asks for `n` texts at second `now`. If at least `n` tokens are in the bucket, it takes `n` out and returns `True`. Otherwise it takes nothing and returns `False`.

The class `Bucket` below is the gateway's program. **Find out why it gives the customer too little, and repair it** so that it does exactly what the contract says. Its answers must be exact even after thousands of asks.
