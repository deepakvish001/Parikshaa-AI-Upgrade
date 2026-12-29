Take the API key out of a link and put it into a header.

An accounting firm's old scripts put the key into the link, and forty people can read the proxy's log of all links.

**Write `clean_request(url, headers)`.** **Return two things**: the new link and the new headers.

- The key is the value of the query field named `api_key`, in capital or small letters (`API_KEY`, `Api_Key`). `api_key_date` is another field. The key's field is there at most once.
- Take that field out of the link. **Everything else in the link stays letter by letter as it was**, in the same order. If no field is left, the `?` goes too.
- Add the header `Authorization` with the value `Bearer `, then the key. In the link the key may hold codes such as `%2B`; the header needs the real letters. A `+` in the link is a real `+`.
- If the headers already have an `Authorization`, in capital or small letters, leave them as they are and only clean the link.
- If the key is missing or empty, add no header.
