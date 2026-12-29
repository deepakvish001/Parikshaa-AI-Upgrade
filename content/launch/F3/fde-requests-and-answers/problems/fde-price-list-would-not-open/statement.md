Open the answer to a price list request, or say exactly what arrived instead.

A property portal fetches a builder's price list every morning. The status is always `200`, but on some days the program stops with "not valid JSON". The builder asks: "Tell us **what** you got."

**Write `open_answer(body, length)`.** `body` is the text that arrived. `length` is the number of **bytes** the builder's system announced in UTF-8, or `None` if it announced nothing. **Return the dict of the first rule that fits:**

1. `length` is given and `body` has fewer bytes in UTF-8: `{"kind": "cut", "got": got, "of": length}`, where `got` is the number of bytes that came.
2. Now clean the body: remove one byte order mark `\ufeff` at the start, then white space at both ends. Nothing left: `{"kind": "empty"}`.
3. It begins with `<`: `{"kind": "page", "title": title}`. The title is the text between the first `<title>` and the next `</title>`, both in capital or small letters. Make every run of white space one space, with none at the ends. If a mark is missing or the text is empty, the title is `None`.
4. It is valid JSON, an object or a list: `{"kind": "data", "data": value}`.
5. It is valid JSON, and the value is a **text**: an old gateway packs the answer twice. Open that text as JSON once more. An object or a list is `data` as in rule 4.
6. Everything else, also a bare number or `null`: `{"kind": "broken", "start": start}`, where `start` is the first 30 characters of the cleaned body.
