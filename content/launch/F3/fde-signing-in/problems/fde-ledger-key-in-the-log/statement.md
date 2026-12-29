Farida's accounting firm reads its clients' ledgers through an API. The old scripts put the firm's key into the link. Every link is written to the office proxy's log, and forty people can read that log. The key must move into a header.

**Write `clean_request(url, headers)`.** It returns two things: the new link and the new headers.

- The key is the value of the query field named `api_key`, in capital or small letters (`API_KEY`, `Api_Key`). Only this exact name counts: `api_key_date` is another field. The field is there at most once.
- Take that field out of the link. **Everything else in the link stays letter by letter as it was**, in the same order. If no field is left, the `?` goes too.
- Add the header `Authorization` with the value `Bearer `, then the key. In the link the key may hold codes such as `%2B`; the header needs the real letters. A `+` in the link is a real `+`.
- If the headers already have an `Authorization`, in capital or small letters, leave the headers as they are and only clean the link.
- If the key is missing or empty, add no header.
